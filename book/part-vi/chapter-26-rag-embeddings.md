# Chapter 26: RAG, Embeddings, and Giving AI Knowledge

---

> "An AI model knows everything it was trained on and nothing else. RAG is how you teach it your stuff." -- pragmatic AI engineering

---

## Key Topics

- **The knowledge problem** -- why AI models do not know your data
- **Retrieval-Augmented Generation (RAG)** -- the pattern that solves it
- **Embeddings in practice** -- turning text into searchable vectors
- **Vector databases** -- storing and querying embeddings
- **Building a RAG pipeline** -- from documents to answers
- **Chunking strategies** -- splitting documents effectively
- **Improving RAG quality** -- reranking, query expansion, and beyond
- **Practical RAG architecture** -- putting it all together

---

## Why This Chapter Matters

Your AI chatbot knows about the world, but it does not know about your company's policies, your product documentation, or your user's uploaded files. When a customer asks "What is your return policy?" and the AI makes something up, you have a serious problem.

RAG solves this. It is the most important pattern in applied AI engineering, and it is how most production AI applications work. After this chapter, you will be able to build AI features that answer questions about **any** collection of documents.

---

## The Knowledge Problem

```
THE FUNDAMENTAL ISSUE

  User: "What is the return policy for electronics?"

  AI without RAG:
    "Most stores allow 30-day returns for electronics..."
    (Generic. Possibly wrong for YOUR store.)

  AI with RAG:
    1. Searches your policy documents
    2. Finds the relevant section
    3. "Our electronics return policy allows returns
       within 15 days with original packaging.
       Opened software is exchange-only."
    (Specific. Accurate. Sourced from your data.)
```

Three approaches to giving AI custom knowledge, from Chapter 23:

```
APPROACH COMPARISON

  PROMPTING:
    Stuff context into the prompt.
    Works for small amounts of data.
    Limit: prompt length (context window).

  RAG:
    Search for relevant context at query time.
    Feed only relevant parts to the AI.
    Works for any amount of data.

  FINE-TUNING:
    Train knowledge into the model.
    Expensive. Hard to update. Overkill for most cases.

  RAG is the sweet spot for most applications.
```

---

## How RAG Works

RAG has two phases: **indexing** (prepare your data) and **querying** (answer questions).

```
RAG FLOW

  INDEXING (done once, updated as data changes):
    Documents -> Split into chunks -> Generate embeddings
                                           |
                                    Store in vector DB

  QUERYING (done per user question):
    User question -> Generate embedding
                         |
                  Search vector DB for similar chunks
                         |
                  Top chunks + question -> AI model
                         |
                  AI generates answer using the chunks
```

### Step by Step

```
1. INDEXING YOUR DOCUMENTS

   "Our return policy allows 15-day returns
    for electronics with original packaging.
    Opened software is exchange-only.
    Refunds are processed within 5 business days."
         |
         v
   Split into chunks:
     Chunk 1: "Our return policy allows 15-day returns
               for electronics with original packaging."
     Chunk 2: "Opened software is exchange-only."
     Chunk 3: "Refunds are processed within 5 business days."
         |
         v
   Generate embeddings (one per chunk):
     Chunk 1 -> [0.12, -0.34, 0.56, ...]
     Chunk 2 -> [0.15, -0.31, 0.52, ...]
     Chunk 3 -> [-0.22, 0.45, 0.11, ...]
         |
         v
   Store chunks + embeddings in vector database

2. ANSWERING A QUESTION

   Question: "Can I return opened software?"
         |
         v
   Generate embedding for the question:
     [0.14, -0.33, 0.54, ...]
         |
         v
   Search vector DB for similar embeddings:
     Most similar: Chunk 2 (0.95 similarity)
     Also relevant: Chunk 1 (0.82 similarity)
         |
         v
   Build prompt:
     "Answer the question using ONLY the context below.

      Context:
      - Opened software is exchange-only.
      - Our return policy allows 15-day returns
        for electronics with original packaging.

      Question: Can I return opened software?"
         |
         v
   AI response:
     "Opened software cannot be returned for a refund,
      but it can be exchanged."
```

---

## Embeddings in Practice

You learned what embeddings are in Chapter 23. Now you will use them.

### Generating Embeddings

```javascript
// Using OpenAI's embedding model
import OpenAI from "openai";

const openai = new OpenAI();

async function getEmbedding(text) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  return response.data[0].embedding;
  // Returns an array of 1536 numbers
}

// Generate embeddings for multiple texts at once (cheaper)
async function getEmbeddings(texts) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: texts,  // Array of strings
  });

  return response.data.map((item) => item.embedding);
}
```

### Measuring Similarity

Two embeddings are similar if their vectors point in the same direction. This is measured with **cosine similarity**.

```javascript
function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  // Returns -1 to 1 (higher = more similar)
}

// Example usage
const embedding1 = await getEmbedding("How do I return a product?");
const embedding2 = await getEmbedding("What is the refund policy?");
const embedding3 = await getEmbedding("What color is the sky?");

console.log(cosineSimilarity(embedding1, embedding2));
// ~0.89 (very similar -- both about returns/refunds)

console.log(cosineSimilarity(embedding1, embedding3));
// ~0.21 (not similar -- unrelated topics)
```

---

## Vector Databases

You could store embeddings in a regular database, but **vector databases** are optimized for similarity search -- finding the nearest neighbors to a query vector quickly.

### Options

```
VECTOR DATABASE OPTIONS

  HOSTED (easiest to start):
    Pinecone    -- Fully managed, generous free tier
    Weaviate    -- Open-source, cloud or self-hosted
    Qdrant      -- Open-source, fast, Rust-based

  EMBEDDED (runs in your app):
    ChromaDB    -- Python-native, good for prototyping
    LanceDB     -- Serverless, embeds in your app

  ADD-ONS (use your existing DB):
    pgvector    -- PostgreSQL extension
    SQLite-vec  -- SQLite extension

  FOR THIS BOOK: We use Pinecone (hosted) for
  simplicity, and mention pgvector for those who
  already have PostgreSQL from Chapter 17.
```

### Using Pinecone

```javascript
import { Pinecone } from "@pinecone-database/pinecone";

// Initialize
const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

const index = pinecone.index("my-knowledge-base");

// Store a chunk with its embedding
async function storeChunk(id, text, embedding, metadata = {}) {
  await index.upsert([
    {
      id: id,
      values: embedding,
      metadata: {
        text: text,
        source: metadata.source || "unknown",
        ...metadata,
      },
    },
  ]);
}

// Search for similar chunks
async function searchSimilar(queryEmbedding, topK = 5) {
  const results = await index.query({
    vector: queryEmbedding,
    topK: topK,
    includeMetadata: true,
  });

  return results.matches.map((match) => ({
    text: match.metadata.text,
    score: match.score,
    source: match.metadata.source,
  }));
}
```

### Using pgvector (PostgreSQL)

If you already have PostgreSQL from Chapter 17:

```sql
-- Enable the extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create a table for document chunks
CREATE TABLE document_chunks (
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  source VARCHAR(255),
  embedding vector(1536)  -- 1536 dimensions for text-embedding-3-small
);

-- Create an index for fast similarity search
CREATE INDEX ON document_chunks
  USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);

-- Search for similar chunks
SELECT content, source,
       1 - (embedding <=> $1::vector) AS similarity
FROM document_chunks
ORDER BY embedding <=> $1::vector
LIMIT 5;
```

---

## Chunking: Splitting Documents Effectively

How you split documents into chunks dramatically affects RAG quality.

### Chunking Strategies

```
CHUNKING APPROACHES

  FIXED SIZE (simplest):
    Split every N characters or tokens.
    Pro: Easy to implement.
    Con: Cuts mid-sentence, loses context.

  SENTENCE-BASED:
    Split on sentence boundaries.
    Pro: Each chunk is coherent.
    Con: Sentences vary wildly in length.

  PARAGRAPH-BASED:
    Split on paragraph breaks.
    Pro: Preserves natural groupings.
    Con: Paragraphs can be very long or very short.

  SEMANTIC (best, most complex):
    Split where the topic changes.
    Pro: Each chunk is about one thing.
    Con: Harder to implement.

  RECOMMENDED: Start with paragraph-based, then
  add overlap between chunks.
```

### Implementation

```javascript
// Simple paragraph-based chunking with overlap
function chunkDocument(text, maxChunkSize = 500, overlap = 50) {
  const paragraphs = text.split(/\n\n+/);
  const chunks = [];
  let currentChunk = "";

  for (const paragraph of paragraphs) {
    // If adding this paragraph exceeds max size, save current chunk
    if (currentChunk.length + paragraph.length > maxChunkSize
        && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());

      // Start new chunk with overlap from end of previous
      const overlapText = currentChunk.slice(-overlap);
      currentChunk = overlapText + "\n\n" + paragraph;
    } else {
      currentChunk += (currentChunk ? "\n\n" : "") + paragraph;
    }
  }

  // Do not forget the last chunk
  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }

  return chunks;
}

// Usage
const document = `Our return policy is generous and customer-friendly.

Electronics can be returned within 15 days of purchase.
All items must be in original packaging with receipt.

Opened software is exchange-only and cannot be refunded.
Digital downloads are non-refundable once accessed.

Refunds are processed within 5 business days.
Store credit is issued immediately.`;

const chunks = chunkDocument(document, 200, 30);
// Produces 3-4 chunks, each coherent and with slight overlap
```

### Why Overlap Matters

```
WITHOUT OVERLAP:
  Chunk 1: "...must be in original packaging with receipt."
  Chunk 2: "Opened software is exchange-only..."

  Query: "Do I need the original packaging for software returns?"
  Problem: Relevant info is split across chunks.

WITH OVERLAP:
  Chunk 1: "...must be in original packaging with receipt."
  Chunk 2: "...original packaging with receipt.
             Opened software is exchange-only..."

  Query: "Do I need the original packaging for software returns?"
  Chunk 2 contains both pieces of information.
```

---

## Building a Complete RAG Pipeline

Here is a full working RAG system.

### Step 1: Index Documents

```javascript
// indexer.js
import { readFile, readdir } from "fs/promises";
import path from "path";
import { getEmbeddings } from "./embeddings.js";
import { storeChunk } from "./vectordb.js";
import { chunkDocument } from "./chunker.js";

async function indexDocument(filePath) {
  // 1. Read the document
  const text = await readFile(filePath, "utf-8");

  // 2. Split into chunks
  const chunks = chunkDocument(text, 500, 50);
  console.log(`Split into ${chunks.length} chunks`);

  // 3. Generate embeddings for all chunks (batched)
  const embeddings = await getEmbeddings(chunks);

  // 4. Store each chunk with its embedding
  for (let i = 0; i < chunks.length; i++) {
    await storeChunk(
      `${filePath}-chunk-${i}`,
      chunks[i],
      embeddings[i],
      { source: filePath, chunkIndex: i }
    );
  }

  console.log(`Indexed ${chunks.length} chunks from ${filePath}`);
}

// Index all documents in a directory
async function indexDirectory(dirPath) {
  const files = await readdir(dirPath);
  for (const file of files) {
    if (file.endsWith(".txt") || file.endsWith(".md")) {
      await indexDocument(path.join(dirPath, file));
    }
  }
}
```

### Step 2: Query with RAG

```javascript
// rag.js
import Anthropic from "@anthropic-ai/sdk";
import { getEmbedding } from "./embeddings.js";
import { searchSimilar } from "./vectordb.js";

const anthropic = new Anthropic();

async function askQuestion(question) {
  // 1. Generate embedding for the question
  const questionEmbedding = await getEmbedding(question);

  // 2. Find relevant chunks
  const relevantChunks = await searchSimilar(questionEmbedding, 5);

  // 3. Build context from chunks
  const context = relevantChunks
    .map((chunk, i) => `[Source: ${chunk.source}]\n${chunk.text}`)
    .join("\n\n---\n\n");

  // 4. Build the prompt
  const systemPrompt = `You are a helpful assistant that answers questions
based on the provided context.

RULES:
- ONLY use information from the context below to answer.
- If the context does not contain enough information to answer,
  say "I don't have enough information to answer that question."
- Cite which source the information came from.
- Be concise and direct.`;

  const userPrompt = `Context:
${context}

---

Question: ${question}`;

  // 5. Get AI response
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 500,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  return {
    answer: response.content[0].text,
    sources: relevantChunks.map((c) => c.source),
  };
}
```

### Step 3: API Endpoint

```javascript
// routes/ask.js (Express)
router.post("/ask", async (req, res) => {
  const { question } = req.body;

  if (!question || question.length > 1000) {
    return res.status(400).json({ error: "Invalid question" });
  }

  try {
    const result = await askQuestion(question);
    res.json({
      answer: result.answer,
      sources: result.sources,
    });
  } catch (error) {
    console.error("RAG query failed:", error);
    res.status(500).json({ error: "Failed to process question" });
  }
});
```

---

## Improving RAG Quality

Your first RAG implementation will work, but there are several techniques to make it better.

### Technique 1: Reranking

Vector search gives you the most **similar** chunks, but similar is not always **relevant**. Reranking uses a second model to score relevance more precisely.

```javascript
async function rerankResults(question, chunks) {
  // Use AI to score each chunk's relevance
  const scoredChunks = await Promise.all(
    chunks.map(async (chunk) => {
      const response = await anthropic.messages.create({
        model: "claude-haiku-4-20250514",  // Cheap model for scoring
        max_tokens: 10,
        messages: [{
          role: "user",
          content: `Rate 1-10 how relevant this text is to the question.
Question: "${question}"
Text: "${chunk.text}"
Respond with ONLY a number 1-10.`,
        }],
      });

      return {
        ...chunk,
        relevanceScore: parseInt(response.content[0].text) || 0,
      };
    })
  );

  // Sort by relevance and return top results
  return scoredChunks
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 3);
}
```

### Technique 2: Query Expansion

Sometimes the user's question does not match the language in your documents. Expand the query to find more relevant results.

```javascript
async function expandQuery(question) {
  const response = await anthropic.messages.create({
    model: "claude-haiku-4-20250514",
    max_tokens: 100,
    messages: [{
      role: "user",
      content: `Generate 3 alternative phrasings of this question
for a document search. Return only the questions, one per line.

Question: "${question}"`,
    }],
  });

  const alternatives = response.content[0].text.split("\n").filter(Boolean);
  return [question, ...alternatives];
}

// Search with all variations, deduplicate results
async function enhancedSearch(question) {
  const queries = await expandQuery(question);
  const allResults = [];

  for (const query of queries) {
    const embedding = await getEmbedding(query);
    const results = await searchSimilar(embedding, 3);
    allResults.push(...results);
  }

  // Deduplicate by chunk ID, keep highest score
  const unique = new Map();
  for (const result of allResults) {
    const existing = unique.get(result.id);
    if (!existing || result.score > existing.score) {
      unique.set(result.id, result);
    }
  }

  return Array.from(unique.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
```

---

## Key Takeaways

- **RAG solves the knowledge problem.** AI models do not know your data. RAG retrieves relevant documents and feeds them to the model at query time.

- **Embeddings enable semantic search.** Convert text to vectors, then find similar vectors. This finds relevant content by meaning, not just keywords.

- **Chunking quality determines RAG quality.** Split documents at natural boundaries with overlap. Chunks should be coherent and self-contained.

- **Vector databases make search fast.** Use Pinecone for simplicity, pgvector if you already have PostgreSQL. Start simple and scale as needed.

- **Layer techniques for better results.** Reranking, query expansion, and hybrid search all improve answer quality. Add them incrementally.

- **Always ground AI responses in sources.** Tell the model to use only the provided context and cite sources. This prevents hallucination and builds user trust.

---

*Next up: Chapter 27 goes beyond question-answering -- you will build AI agents that can reason, plan, and take actions in the real world.*

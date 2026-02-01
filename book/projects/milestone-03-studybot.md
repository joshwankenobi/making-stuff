# Milestone Project 3: StudyBot (AI-Powered Study Assistant)

---

## What You Will Build

A full AI-powered application where users can upload documents, build a personal knowledge base, ask questions about their content, and generate quizzes. StudyBot uses **RAG** to retrieve relevant information from uploaded documents, **tool use** to take actions like generating flashcards and quizzes, and **prompt engineering** to deliver reliable, well-formatted responses.

```
STUDYBOT -- FEATURE SUMMARY

  - Upload documents (PDF, text, markdown)
  - Automatic chunking and embedding of documents
  - Ask questions about your documents (RAG)
  - AI cites sources in its answers
  - Generate quizzes from document content
  - Generate flashcard sets for study
  - Conversation history per document collection
  - React frontend with chat interface
  - Express API backend
  - PostgreSQL for users and metadata
  - Pinecone for vector storage
  - Claude API for AI reasoning and generation
```

---

## Tech Stack

```
ARCHITECTURE

  React (Vite)          Frontend UI
       |
       | HTTP/JSON
       v
  Express.js            API server
       |
       |---- Prisma ---> PostgreSQL    Users, documents, history
       |
       |---- SDK ------> Pinecone      Vector embeddings
       |
       |---- SDK ------> OpenAI        Embeddings generation
       |
       |---- SDK ------> Claude API    Chat, quizzes, flashcards
```

---

## Skills Practiced

```
SKILLS MAP -- EVERY CHAPTER COMES TOGETHER

  Part I (Foundation):
    Ch 1-3:  Understanding how data flows over the internet

  Part II (Setup):
    Ch 4-6:  Dev environment, terminal, AI as coding partner

  Part III (Code):
    Ch 7-11: JavaScript fundamentals throughout

  Part IV (Full Stack):
    Ch 12: HTML/CSS for the interface
    Ch 13: Fetch API for client-server communication
    Ch 14: React components, state, chat UI
    Ch 15: UX design for the upload and chat flows
    Ch 16: Express routes, middleware, file uploads
    Ch 17: PostgreSQL for users and document metadata
    Ch 18: Authentication for user accounts

  Part V (Professional):
    Ch 19: Git for version control
    Ch 20: Deployment to production
    Ch 21: Testing the RAG pipeline and agent
    Ch 22: Code quality and project structure

  Part VI (AI):
    Ch 23: Understanding model capabilities and costs
    Ch 24: Calling AI APIs, streaming, structured output
    Ch 25: Prompt engineering for reliable AI features
    Ch 26: RAG pipeline with embeddings and Pinecone
    Ch 27: Agent loop with tool use for quizzes/flashcards
```

---

## Project Structure

```
studybot/
├── client/                    React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── DocumentUpload.jsx
│   │   │   ├── DocumentList.jsx
│   │   │   ├── QuizView.jsx
│   │   │   ├── FlashcardView.jsx
│   │   │   └── SourceCitation.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Collection.jsx
│   │   │   └── Login.jsx
│   │   ├── hooks/
│   │   │   ├── useChat.js
│   │   │   └── useDocuments.js
│   │   └── App.jsx
│   └── index.html
├── server/
│   ├── routes/
│   │   ├── auth.js
│   │   ├── documents.js
│   │   ├── chat.js
│   │   └── study.js
│   ├── services/
│   │   ├── chunker.js
│   │   ├── embeddings.js
│   │   ├── vectorStore.js
│   │   ├── rag.js
│   │   └── agent.js
│   ├── prompts/
│   │   ├── chat.js
│   │   ├── quiz.js
│   │   └── flashcards.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── prisma/
│   │   └── schema.prisma
│   └── index.js
├── tests/
│   ├── chunker.test.js
│   ├── rag.test.js
│   └── prompts.test.js
└── package.json
```

---

## Phase 1: Database and Authentication

### Database Schema

```prisma
// server/prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id          String       @id @default(cuid())
  email       String       @unique
  name        String
  password    String
  collections Collection[]
  createdAt   DateTime     @default(now())
}

model Collection {
  id        String     @id @default(cuid())
  name      String
  userId    String
  user      User       @relation(fields: [userId], references: [id])
  documents Document[]
  chats     Chat[]
  createdAt DateTime   @default(now())
}

model Document {
  id           String     @id @default(cuid())
  filename     String
  originalName String
  contentType  String
  chunkCount   Int        @default(0)
  collectionId String
  collection   Collection @relation(fields: [collectionId], references: [id])
  createdAt    DateTime   @default(now())
}

model Chat {
  id           String     @id @default(cuid())
  collectionId String
  collection   Collection @relation(fields: [collectionId], references: [id])
  messages     Message[]
  createdAt    DateTime   @default(now())
}

model Message {
  id        String   @id @default(cuid())
  chatId    String
  chat      Chat     @relation(fields: [chatId], references: [id])
  role      String   // "user" or "assistant"
  content   String
  sources   String[] // chunk IDs used for this response
  createdAt DateTime @default(now())
}
```

### Authentication Setup

Authentication follows the same patterns from Chapter 18 and Milestone Project 2. Set up Auth.js with email/password credentials.

```javascript
// server/routes/auth.js
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../db.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, name, password } = req.body;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return res.status(400).json({ error: "Email already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { email, name, password: hashedPassword },
  });

  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, user: { id: user.id, email, name } });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

export default router;
```

---

## Phase 2: Document Upload and Processing

### File Upload

```javascript
// server/middleware/upload.js
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".txt", ".md"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, TXT, and MD files are allowed"));
    }
  },
});
```

### Document Processing Pipeline

```javascript
// server/routes/documents.js
import express from "express";
import { readFile } from "fs/promises";
import { upload } from "../middleware/upload.js";
import { requireAuth } from "../middleware/auth.js";
import { chunkDocument } from "../services/chunker.js";
import { generateAndStoreEmbeddings } from "../services/embeddings.js";
import { prisma } from "../db.js";

const router = express.Router();

router.post(
  "/collections/:collectionId/documents",
  requireAuth,
  upload.single("document"),
  async (req, res) => {
    const { collectionId } = req.params;

    // Verify collection belongs to user
    const collection = await prisma.collection.findFirst({
      where: { id: collectionId, userId: req.user.id },
    });

    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    try {
      // 1. Read the uploaded file
      const text = await extractText(req.file);

      // 2. Chunk the document
      const chunks = chunkDocument(text, 500, 50);

      // 3. Generate embeddings and store in Pinecone
      await generateAndStoreEmbeddings(
        chunks,
        collectionId,
        req.file.filename
      );

      // 4. Save document metadata to PostgreSQL
      const document = await prisma.document.create({
        data: {
          filename: req.file.filename,
          originalName: req.file.originalname,
          contentType: req.file.mimetype,
          chunkCount: chunks.length,
          collectionId: collectionId,
        },
      });

      res.json({
        document,
        chunksCreated: chunks.length,
        message: "Document uploaded and indexed successfully",
      });
    } catch (error) {
      console.error("Document processing failed:", error);
      res.status(500).json({ error: "Failed to process document" });
    }
  }
);

async function extractText(file) {
  const ext = file.originalname.toLowerCase().split(".").pop();

  if (ext === "txt" || ext === "md") {
    return await readFile(file.path, "utf-8");
  }

  if (ext === "pdf") {
    // Use pdf-parse library
    const pdfParse = (await import("pdf-parse")).default;
    const buffer = await readFile(file.path);
    const data = await pdfParse(buffer);
    return data.text;
  }

  throw new Error(`Unsupported file type: ${ext}`);
}

export default router;
```

### Chunking Service

```javascript
// server/services/chunker.js
export function chunkDocument(text, maxChunkSize = 500, overlap = 50) {
  // Clean the text
  const cleaned = text.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n");

  const paragraphs = cleaned.split(/\n\n+/);
  const chunks = [];
  let currentChunk = "";

  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim();
    if (!trimmed) continue;

    if (currentChunk.length + trimmed.length > maxChunkSize
        && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());

      // Overlap: carry end of previous chunk into next
      const words = currentChunk.split(/\s+/);
      const overlapWords = words.slice(-Math.ceil(overlap / 5));
      currentChunk = overlapWords.join(" ") + "\n\n" + trimmed;
    } else {
      currentChunk += (currentChunk ? "\n\n" : "") + trimmed;
    }
  }

  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }

  return chunks;
}
```

### Embedding Service

```javascript
// server/services/embeddings.js
import OpenAI from "openai";
import { vectorStore } from "./vectorStore.js";

const openai = new OpenAI();

export async function getEmbedding(text) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });
  return response.data[0].embedding;
}

export async function getEmbeddings(texts) {
  // Batch in groups of 100 (API limit)
  const allEmbeddings = [];

  for (let i = 0; i < texts.length; i += 100) {
    const batch = texts.slice(i, i + 100);
    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: batch,
    });
    allEmbeddings.push(...response.data.map((d) => d.embedding));
  }

  return allEmbeddings;
}

export async function generateAndStoreEmbeddings(chunks, collectionId, docId) {
  const embeddings = await getEmbeddings(chunks);

  const vectors = chunks.map((chunk, i) => ({
    id: `${collectionId}-${docId}-${i}`,
    values: embeddings[i],
    metadata: {
      text: chunk,
      collectionId,
      documentId: docId,
      chunkIndex: i,
    },
  }));

  await vectorStore.upsert(vectors);
}
```

---

## Phase 3: RAG Chat

### RAG Service

```javascript
// server/services/rag.js
import Anthropic from "@anthropic-ai/sdk";
import { getEmbedding } from "./embeddings.js";
import { vectorStore } from "./vectorStore.js";

const anthropic = new Anthropic();

const CHAT_SYSTEM_PROMPT = `You are StudyBot, an AI study assistant that
helps users understand their uploaded documents.

RULES:
- ONLY answer based on the provided context from the user's documents.
- If the context does not contain enough information, say so clearly.
- Cite your sources by referencing the document name.
- Be clear, educational, and encouraging.
- Use bullet points and formatting for readability.
- If the user asks you to explain something, break it down simply.`;

export async function ragQuery(question, collectionId, chatHistory = []) {
  // 1. Embed the question
  const questionEmbedding = await getEmbedding(question);

  // 2. Search for relevant chunks in this collection
  const results = await vectorStore.query({
    vector: questionEmbedding,
    topK: 5,
    filter: { collectionId: { $eq: collectionId } },
    includeMetadata: true,
  });

  // 3. Build context from results
  const context = results.matches
    .filter((m) => m.score > 0.3) // Minimum relevance threshold
    .map((m) => `[Source: ${m.metadata.documentId}]\n${m.metadata.text}`)
    .join("\n\n---\n\n");

  if (!context) {
    return {
      answer: "I could not find relevant information in your documents "
        + "to answer that question. Try rephrasing or uploading more "
        + "documents on this topic.",
      sources: [],
    };
  }

  // 4. Build messages with chat history
  const messages = [
    ...chatHistory.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
    {
      role: "user",
      content: `Context from documents:
${context}

---

Question: ${question}`,
    },
  ];

  // 5. Get AI response
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: CHAT_SYSTEM_PROMPT,
    messages,
  });

  return {
    answer: response.content[0].text,
    sources: results.matches
      .filter((m) => m.score > 0.3)
      .map((m) => ({
        documentId: m.metadata.documentId,
        chunkIndex: m.metadata.chunkIndex,
        score: m.score,
        excerpt: m.metadata.text.substring(0, 100) + "...",
      })),
  };
}
```

### Chat Route

```javascript
// server/routes/chat.js
import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { ragQuery } from "../services/rag.js";
import { prisma } from "../db.js";

const router = express.Router();

router.post("/collections/:collectionId/chat", requireAuth, async (req, res) => {
  const { collectionId } = req.params;
  const { message, chatId } = req.body;

  // Verify collection belongs to user
  const collection = await prisma.collection.findFirst({
    where: { id: collectionId, userId: req.user.id },
  });

  if (!collection) {
    return res.status(404).json({ error: "Collection not found" });
  }

  // Get or create chat
  let chat;
  if (chatId) {
    chat = await prisma.chat.findFirst({
      where: { id: chatId, collectionId },
      include: { messages: { orderBy: { createdAt: "asc" }, take: 20 } },
    });
  }

  if (!chat) {
    chat = await prisma.chat.create({
      data: { collectionId },
      include: { messages: true },
    });
  }

  // Save user message
  await prisma.message.create({
    data: {
      chatId: chat.id,
      role: "user",
      content: message,
    },
  });

  // Get RAG response
  const result = await ragQuery(message, collectionId, chat.messages);

  // Save assistant message
  const assistantMessage = await prisma.message.create({
    data: {
      chatId: chat.id,
      role: "assistant",
      content: result.answer,
      sources: result.sources.map((s) => s.documentId),
    },
  });

  res.json({
    chatId: chat.id,
    message: {
      id: assistantMessage.id,
      role: "assistant",
      content: result.answer,
      sources: result.sources,
    },
  });
});

export default router;
```

---

## Phase 4: Study Tools Agent

This is where the agent pattern from Chapter 27 comes in. StudyBot can generate quizzes and flashcards using tool use.

### Study Agent

```javascript
// server/services/agent.js
import Anthropic from "@anthropic-ai/sdk";
import { ragQuery } from "./rag.js";

const anthropic = new Anthropic();

const STUDY_TOOLS = [
  {
    name: "search_documents",
    description: `Search the user's document collection for information
      on a topic. Use this to find relevant content before generating
      quizzes or flashcards.`,
    input_schema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "What to search for in the documents",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "generate_quiz",
    description: `Generate a multiple-choice quiz based on document
      content. Returns a formatted quiz with questions, options,
      and correct answers.`,
    input_schema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "The topic for the quiz",
        },
        num_questions: {
          type: "number",
          description: "Number of questions (3-10)",
        },
        difficulty: {
          type: "string",
          enum: ["easy", "medium", "hard"],
          description: "Difficulty level",
        },
        context: {
          type: "string",
          description: "Document content to base questions on",
        },
      },
      required: ["topic", "num_questions", "context"],
    },
  },
  {
    name: "generate_flashcards",
    description: `Generate study flashcards from document content.
      Returns cards with front (question/term) and back
      (answer/definition).`,
    input_schema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "The topic for the flashcards",
        },
        num_cards: {
          type: "number",
          description: "Number of flashcards (5-20)",
        },
        context: {
          type: "string",
          description: "Document content to base cards on",
        },
      },
      required: ["topic", "num_cards", "context"],
    },
  },
];

const AGENT_SYSTEM_PROMPT = `You are StudyBot's study tools agent.
You help users create quizzes and flashcards from their documents.

WORKFLOW:
1. When the user asks for a quiz or flashcards, FIRST search their
   documents to find relevant content.
2. Then use the relevant content to generate the quiz or flashcards.
3. Present the results in a clear, formatted way.

RULES:
- Always search documents first -- never make up content.
- Base all questions and answers on the document content.
- For quizzes: include 4 options per question, mark the correct one.
- For flashcards: keep front short, back detailed but concise.`;

// Tool implementations
const toolImplementations = {
  search_documents: async ({ query }, collectionId) => {
    const result = await ragQuery(query, collectionId);
    return { content: result.answer, sources: result.sources };
  },

  generate_quiz: async ({ topic, num_questions, difficulty = "medium", context }) => {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      system: "Generate a quiz in JSON format based on the provided content.",
      messages: [{
        role: "user",
        content: `Create a ${difficulty} quiz with ${num_questions} questions about "${topic}".

Base ALL questions on this content:
${context}

Return JSON:
{
  "title": "Quiz: ${topic}",
  "questions": [
    {
      "question": "...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correct": 0,
      "explanation": "..."
    }
  ]
}`,
      }],
    });

    try {
      const jsonMatch = response.content[0].text.match(/\{[\s\S]*\}/);
      return JSON.parse(jsonMatch[0]);
    } catch {
      return { error: "Failed to generate quiz format" };
    }
  },

  generate_flashcards: async ({ topic, num_cards, context }) => {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      system: "Generate flashcards in JSON format based on the provided content.",
      messages: [{
        role: "user",
        content: `Create ${num_cards} flashcards about "${topic}".

Base ALL cards on this content:
${context}

Return JSON:
{
  "title": "Flashcards: ${topic}",
  "cards": [
    {
      "front": "question or term",
      "back": "answer or definition"
    }
  ]
}`,
      }],
    });

    try {
      const jsonMatch = response.content[0].text.match(/\{[\s\S]*\}/);
      return JSON.parse(jsonMatch[0]);
    } catch {
      return { error: "Failed to generate flashcard format" };
    }
  },
};

export async function studyAgentLoop(userMessage, collectionId) {
  const messages = [{ role: "user", content: userMessage }];
  let iterations = 0;
  const MAX_ITERATIONS = 8;

  while (iterations < MAX_ITERATIONS) {
    iterations++;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      system: AGENT_SYSTEM_PROMPT,
      tools: STUDY_TOOLS,
      messages,
    });

    if (response.stop_reason !== "tool_use") {
      const text = response.content.find((b) => b.type === "text");
      return {
        type: "text",
        content: text?.text || "I was not able to complete that request.",
      };
    }

    messages.push({ role: "assistant", content: response.content });

    const toolResults = [];
    for (const block of response.content) {
      if (block.type === "tool_use") {
        const impl = toolImplementations[block.name];
        const result = await impl(block.input, collectionId);

        // Check if a quiz or flashcards were generated
        if (block.name === "generate_quiz" && result.questions) {
          // Return structured data for the frontend to render
          messages.push({
            role: "user",
            content: [{
              type: "tool_result",
              tool_use_id: block.id,
              content: JSON.stringify(result),
            }],
          });
          // Let the agent continue to format a response
          continue;
        }

        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: JSON.stringify(result),
        });
      }
    }

    if (toolResults.length > 0) {
      messages.push({ role: "user", content: toolResults });
    }
  }

  return {
    type: "text",
    content: "I ran into some complexity with that request. "
      + "Could you try rephrasing?",
  };
}
```

### Study Route

```javascript
// server/routes/study.js
import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { studyAgentLoop } from "../services/agent.js";

const router = express.Router();

router.post("/collections/:collectionId/study", requireAuth, async (req, res) => {
  const { collectionId } = req.params;
  const { request } = req.body;
  // request examples:
  //   "Generate a 5-question quiz about photosynthesis"
  //   "Make 10 flashcards about key terms in chapter 3"

  try {
    const result = await studyAgentLoop(request, collectionId);
    res.json(result);
  } catch (error) {
    console.error("Study agent error:", error);
    res.status(500).json({ error: "Failed to generate study materials" });
  }
});

export default router;
```

---

## Phase 5: React Frontend

### Chat Interface

```jsx
// client/src/components/ChatInterface.jsx
import { useState, useRef, useEffect } from "react";

export default function ChatInterface({ collectionId }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch(
        `/api/collections/${collectionId}/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ message: userMessage, chatId }),
        }
      );

      const data = await res.json();
      setChatId(data.chatId);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.message.content,
          sources: data.message.sources,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-container">
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message message-${msg.role}`}>
            <div className="message-content">{msg.content}</div>
            {msg.sources && msg.sources.length > 0 && (
              <div className="message-sources">
                Sources: {msg.sources.map((s) => s.documentId).join(", ")}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="message message-assistant">
            <div className="typing-indicator">Thinking...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about your documents..."
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
```

### Document Upload

```jsx
// client/src/components/DocumentUpload.jsx
import { useState } from "react";

export default function DocumentUpload({ collectionId, onUploadComplete }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");

  async function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setProgress("Uploading and processing...");

    const formData = new FormData();
    formData.append("document", file);

    try {
      const res = await fetch(
        `/api/collections/${collectionId}/documents`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: formData,
        }
      );

      const data = await res.json();
      setProgress(
        `Indexed ${data.chunksCreated} chunks from ${file.name}`
      );
      onUploadComplete?.(data.document);
    } catch (error) {
      setProgress("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="upload-section">
      <label className="upload-button">
        {uploading ? "Processing..." : "Upload Document"}
        <input
          type="file"
          accept=".pdf,.txt,.md"
          onChange={handleUpload}
          disabled={uploading}
          hidden
        />
      </label>
      {progress && <p className="upload-progress">{progress}</p>}
    </div>
  );
}
```

### Quiz View

```jsx
// client/src/components/QuizView.jsx
import { useState } from "react";

export default function QuizView({ quiz }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = quiz.questions[currentQ];

  function handleSelect(index) {
    if (showAnswer) return;
    setSelected(index);
    setShowAnswer(true);
    if (index === question.correct) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (currentQ + 1 >= quiz.questions.length) {
      setFinished(true);
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowAnswer(false);
    }
  }

  if (finished) {
    return (
      <div className="quiz-results">
        <h2>Quiz Complete</h2>
        <p className="score">
          {score} / {quiz.questions.length} correct
        </p>
      </div>
    );
  }

  return (
    <div className="quiz">
      <h3>{quiz.title}</h3>
      <p className="question-counter">
        Question {currentQ + 1} of {quiz.questions.length}
      </p>
      <p className="question-text">{question.question}</p>

      <div className="options">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={`option
              ${selected === i ? "selected" : ""}
              ${showAnswer && i === question.correct ? "correct" : ""}
              ${showAnswer && selected === i && i !== question.correct
                ? "incorrect" : ""}`}
          >
            {option}
          </button>
        ))}
      </div>

      {showAnswer && (
        <div className="explanation">
          <p>{question.explanation}</p>
          <button onClick={handleNext}>
            {currentQ + 1 >= quiz.questions.length ? "See Results" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}
```

---

## Phase 6: Testing

### RAG Pipeline Tests

```javascript
// tests/rag.test.js
import { describe, it, expect } from "vitest";
import { chunkDocument } from "../server/services/chunker.js";

describe("Document Chunker", () => {
  it("splits text into chunks under max size", () => {
    const text = "Paragraph one content here.\n\n"
      + "Paragraph two content here.\n\n"
      + "Paragraph three content here.";

    const chunks = chunkDocument(text, 50, 10);

    for (const chunk of chunks) {
      expect(chunk.length).toBeLessThanOrEqual(70); // max + overlap
    }
  });

  it("preserves all content across chunks", () => {
    const text = "First paragraph.\n\nSecond paragraph.\n\nThird paragraph.";
    const chunks = chunkDocument(text, 30, 5);

    // Every paragraph should appear in at least one chunk
    expect(chunks.some((c) => c.includes("First"))).toBe(true);
    expect(chunks.some((c) => c.includes("Second"))).toBe(true);
    expect(chunks.some((c) => c.includes("Third"))).toBe(true);
  });

  it("handles empty input", () => {
    const chunks = chunkDocument("", 500, 50);
    expect(chunks).toEqual([]);
  });

  it("handles single paragraph", () => {
    const chunks = chunkDocument("Just one paragraph.", 500, 50);
    expect(chunks).toHaveLength(1);
    expect(chunks[0]).toBe("Just one paragraph.");
  });
});
```

### Prompt Tests

```javascript
// tests/prompts.test.js
import { describe, it, expect } from "vitest";

describe("Prompt Templates", () => {
  it("chat system prompt includes required sections", () => {
    // Import your actual system prompt
    const prompt = CHAT_SYSTEM_PROMPT;

    expect(prompt).toContain("ONLY answer based on");
    expect(prompt).toContain("cite");
    expect(prompt).toContain("sources");
  });

  it("quiz generation returns valid JSON structure", async () => {
    // Mock or call the actual quiz generation
    const quiz = await generateQuiz({
      topic: "test topic",
      num_questions: 3,
      context: "Some test content about test topic...",
    });

    expect(quiz.questions).toHaveLength(3);
    for (const q of quiz.questions) {
      expect(q).toHaveProperty("question");
      expect(q).toHaveProperty("options");
      expect(q.options).toHaveLength(4);
      expect(q).toHaveProperty("correct");
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThanOrEqual(3);
    }
  });
});
```

---

## Deployment Checklist

```
DEPLOYMENT STEPS

  [ ] Environment variables set:
      DATABASE_URL, ANTHROPIC_API_KEY, OPENAI_API_KEY,
      PINECONE_API_KEY, JWT_SECRET

  [ ] PostgreSQL database provisioned and migrated

  [ ] Pinecone index created (1536 dimensions, cosine metric)

  [ ] File upload directory exists and is writable

  [ ] API rate limiting middleware added

  [ ] CORS configured for your frontend domain

  [ ] Error monitoring set up (Sentry or similar)

  [ ] Cost monitoring for AI API calls

  [ ] File size limits enforced

  [ ] Authentication tested end-to-end
```

---

## Extension Challenges

Once the core app works, try these enhancements:

```
CHALLENGES

  1. STREAMING RESPONSES
     Stream the AI chat responses token-by-token
     using Server-Sent Events (Chapter 24 pattern).

  2. DOCUMENT MANAGEMENT
     Add the ability to delete documents and
     remove their embeddings from Pinecone.

  3. STUDY PROGRESS TRACKING
     Save quiz scores and flashcard progress
     to the database. Show improvement over time.

  4. COLLABORATIVE COLLECTIONS
     Let users share collections with other users
     for group study sessions.

  5. BETTER CHUNKING
     Implement heading-aware chunking that uses
     document structure (markdown headers, PDF
     sections) for smarter splits.
```

---

## What You Have Built

StudyBot uses **every major concept** in this book:

- **Computers and networking** (Parts I-II) to understand how your application runs and communicates
- **JavaScript fundamentals** (Part III) as the language everything is written in
- **Full-stack development** (Part IV) for the React frontend, Express backend, and PostgreSQL database
- **Professional practices** (Part V) with Git, deployment, testing, and code quality
- **AI engineering** (Part VI) with prompt engineering, RAG, embeddings, and agent tool use

This is not a toy project. This is the same architecture used by production AI applications at real companies. The patterns you have learned here -- RAG pipelines, agent loops, prompt engineering, vector search -- are the building blocks of modern AI software.

---

*You have built something real. Next up: Part VII looks at where to go from here.*

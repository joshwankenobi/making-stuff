# Chapter 23: How AI Models Work -- A Builder's Perspective

---

> "You do not need to understand how an engine works to drive a car. But if you are building cars, it helps." -- adapted wisdom

---

## Key Topics

- **Practical AI taxonomy** -- what kinds of AI exist
- **LLMs in depth** -- training, inference, and tokens
- **Fine-tuning vs. RAG vs. prompting** -- three ways to customize AI
- **Multimodal models** -- text, images, audio, and code
- **Embeddings** -- turning text into numbers
- **Open-source vs. proprietary** -- trade-offs
- **Cost structure** -- understanding AI pricing
- **Local vs. API** -- running models yourself vs. calling services

---

## Why This Chapter Matters

In Chapter 6, you learned enough about AI to use it effectively. Now you need enough to **build** with it effectively. This chapter gives you the builder's mental model -- not the math, but the practical knowledge that determines whether your AI features work well and cost a reasonable amount.

---

## Practical AI Taxonomy

```
AI MODEL TYPES FOR BUILDERS

  TEXT GENERATION (LLMs):
    Input: text prompt
    Output: text response
    Use: chatbots, writing, code, analysis
    Examples: Claude, GPT-4, Llama

  EMBEDDINGS:
    Input: text
    Output: array of numbers (vector)
    Use: search, similarity, RAG
    Examples: text-embedding-3-small, Cohere

  IMAGE GENERATION:
    Input: text description
    Output: image
    Examples: DALL-E, Midjourney, Stable Diff

  SPEECH:
    Input: audio -> text (STT)
    Input: text -> audio (TTS)
    Examples: Whisper, ElevenLabs

  MULTIMODAL:
    Input: text + images + files
    Output: text analysis of all inputs
    Examples: Claude 3.5, GPT-4o
```

---

## How LLMs Work (Builder's Version)

### Training

LLMs are trained on massive text datasets. During training, the model learns patterns: grammar, facts, reasoning, code patterns, conversation structures. This process takes months and millions of dollars. You do not train models -- you use pre-trained ones.

### Inference

When you send a prompt, the model generates text one token at a time, predicting the most likely next token based on everything before it. This is why responses stream in word by word.

```
INFERENCE FLOW

  Your prompt -> Model -> Token 1
                       -> Token 2
                       -> Token 3
                       -> ...
                       -> [done]

  Each token is predicted based on:
  - The original prompt
  - All previously generated tokens
  - The model's training knowledge
```

### Key Parameters

```
PARAMETERS YOU CONTROL

  model:        Which model to use
  max_tokens:   Maximum response length
  temperature:  Creativity (0=focused, 1=creative)
  system:       System prompt (persona/rules)
  messages:     Conversation history

  These are the parameters you set when
  calling AI APIs in Chapter 24.
```

---

## Three Ways to Customize AI

```
CUSTOMIZATION SPECTRUM

  PROMPTING (cheapest, fastest):
    Write instructions in the prompt.
    No training needed. Chapter 25.

  RAG (medium effort):
    Feed relevant documents to the model
    at query time. Chapter 26.

  FINE-TUNING (most effort):
    Train the model on your specific data.
    Expensive, but most customized.

  Start with prompting. Move to RAG.
  Fine-tune only if the others fail.
```

---

## Embeddings: Text as Numbers

**Embeddings** convert text into arrays of numbers (vectors) that capture meaning:

```
EMBEDDINGS CONCEPT

  "cat" -> [0.12, -0.34, 0.56, ...]
  "dog" -> [0.11, -0.32, 0.55, ...]
  "car" -> [-0.45, 0.67, -0.12, ...]

  "cat" and "dog" have similar vectors
  (they are related concepts).
  "car" has a very different vector.
```

Embeddings power:
- **Semantic search:** Find documents by meaning, not keywords
- **RAG:** Retrieve relevant context for AI prompts (Chapter 26)
- **Recommendations:** Find similar items
- **Clustering:** Group related content

You will use embeddings extensively in Chapter 26.

---

## Cost Structure

```
AI API PRICING (per 1M tokens, approx. early 2025)
  Check your provider's pricing page for current rates.

  Claude Sonnet:  $3 input / $15 output
  GPT-4o:         $2.50 input / $10 output
  Claude Haiku:   $0.25 input / $1.25 output
  GPT-4o-mini:    $0.15 input / $0.60 output

  Embeddings:     ~$0.02 per 1M tokens

  Rule of thumb:
  - Use cheap models for simple tasks
  - Use expensive models for complex reasoning
  - Cache responses when possible
  - Minimize prompt length (fewer tokens = cheaper)
```

---

## Key Takeaways

- **AI models come in types.** Text generation (LLMs), embeddings, image generation, and multimodal. Know which type fits your use case.

- **Start with prompting, then RAG, then fine-tuning.** This is the cost-effective order. Most applications never need fine-tuning.

- **Embeddings turn text into numbers.** This enables semantic search and RAG -- essential for giving AI knowledge about your specific data.

- **Cost is per-token.** Use smaller models for simple tasks, larger models for complex ones. Cache and minimize prompt length.

- **You do not need to understand the math.** You need to understand the capabilities, limitations, and costs. That is what this chapter provides.

---

*Next up: Chapter 24 gets practical -- you will call AI APIs from your code, handle streaming responses, and build your first AI-powered feature.*

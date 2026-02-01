# Chapter 24: Working with AI APIs

---

> "An API is just a conversation between two programs." -- Chapter 3, revisited

---

## Key Topics

- **Calling Claude and OpenAI APIs from code** -- the practical foundation
- **Authentication and API keys** -- secure access
- **Request structure** -- system prompts, messages, parameters
- **Streaming responses** -- real-time AI output
- **Structured output (JSON)** -- getting reliable, parseable responses
- **Function calling / tool use** -- letting AI trigger actions
- **Error handling and rate limits** -- building resilient integrations
- **Cost management** -- monitoring and controlling spend
- **Building a chat interface** -- your first AI feature

---

## Why This Chapter Matters

Everything in this chapter follows patterns you already know. An AI API call is an HTTP POST request (Chapter 3, Chapter 16). The request body is JSON (Chapter 10). The response is JSON. Error handling uses try/catch (Chapter 11). Streaming uses event-based patterns.

The only new concept is the **structure of AI prompts and responses**. Once you understand that, you can integrate AI into any application.

---

## Your First AI API Call

### Claude API (Anthropic)

```
$ npm install @anthropic-ai/sdk
```

```
// chat.js
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
// Reads ANTHROPIC_API_KEY from env

async function ask(question) {
  const message = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [
      { role: "user", content: question }
    ],
  });

  return message.content[0].text;
}

ask("Explain async/await in 3 sentences.")
  .then(console.log);
```

### OpenAI API

```
$ npm install openai
```

```
// openai-chat.js
import OpenAI from "openai";
const client = new OpenAI();
// Reads OPENAI_API_KEY from env

async function ask(question) {
  const response =
    await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "user", content: question }
      ],
    });

  return response.choices[0].message.content;
}
```

---

## System Prompts

The **system prompt** defines the AI's persona, rules, and behavior:

```
const message = await client.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 1024,
  system: `You are a helpful coding tutor.
    Explain concepts simply.
    Use examples in JavaScript.
    If asked about non-coding topics,
    politely redirect to coding.`,
  messages: [
    { role: "user", content: userQuestion }
  ],
});
```

System prompts are your primary tool for controlling AI behavior in products (Chapter 25).

---

## Streaming Responses

Streaming shows the AI's response as it generates, creating a real-time chat experience:

```
// Streaming with Claude
const stream = client.messages.stream({
  model: "claude-sonnet-4-20250514",
  max_tokens: 1024,
  messages: [
    { role: "user", content: "Tell me a story" }
  ],
});

stream.on("text", (text) => {
  process.stdout.write(text);  // Print as it comes
});

await stream.finalMessage();
```

---

## Structured Output (JSON)

For programmatic use, you need the AI to return structured data, not prose:

```
const message = await client.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 1024,
  messages: [{
    role: "user",
    content: `Analyze this product review
and return JSON with:
- sentiment: "positive", "negative", or "neutral"
- keywords: array of key topics
- summary: one sentence summary

Review: "The laptop is blazing fast and
the keyboard feels amazing. Battery could
be better though."

Return ONLY valid JSON, no other text.`
  }],
});

const analysis = JSON.parse(
  message.content[0].text
);
console.log(analysis.sentiment);  // "positive"
console.log(analysis.keywords);
// ["speed", "keyboard", "battery"]
```

---

## Function Calling / Tool Use

**Tool use** lets the AI trigger functions in your code:

```
const message = await client.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 1024,
  tools: [{
    name: "get_weather",
    description: "Get current weather",
    input_schema: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "City name"
        }
      },
      required: ["city"]
    }
  }],
  messages: [{
    role: "user",
    content: "What is the weather in Tokyo?"
  }],
});

// The AI responds with a tool_use request
// Your code calls the actual weather API
// Then sends the result back to the AI
```

Tool use is the foundation of AI agents (Chapter 27).

---

## Error Handling and Rate Limits

```
async function callAI(prompt) {
  try {
    const message =
      await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        messages: [
          { role: "user", content: prompt }
        ],
      });
    return message.content[0].text;
  } catch (error) {
    if (error.status === 429) {
      // Rate limited -- wait and retry
      await sleep(5000);
      return callAI(prompt);
    }
    if (error.status === 500) {
      // Server error -- retry once
      return callAI(prompt);
    }
    throw error;  // Unknown error
  }
}
```

---

## Cost Management

```
COST MANAGEMENT STRATEGIES

  1. Use the cheapest model that works
     (Haiku for simple, Sonnet for complex)
  2. Cache responses for repeated queries
  3. Minimize prompt length
  4. Set max_tokens appropriately
  5. Monitor usage in your API dashboard
  6. Set spending limits/alerts
```

---

## Key Takeaways

- **AI API calls are just HTTP requests.** Same patterns as Chapter 16: send JSON, get JSON back. The SDK makes it even simpler.

- **System prompts control behavior.** They are your primary tool for shaping AI output in products.

- **Streaming creates real-time experiences.** Use it for chat interfaces and long responses.

- **Structured output (JSON) enables programmatic use.** Ask for JSON when you need to use the AI's response in code, not just display it.

- **Tool use lets AI trigger code.** This is the bridge from AI that talks to AI that acts. Foundation for agents in Chapter 27.

- **Handle errors and manage costs.** Retry on rate limits, use appropriate models, cache when possible.

---

*Next up: Chapter 25 teaches prompt engineering for products -- designing prompts that work reliably at scale, not just in a chat window.*

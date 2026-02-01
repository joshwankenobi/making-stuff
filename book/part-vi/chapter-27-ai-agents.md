# Chapter 27: AI Agents and Tool Use

---

> "A chatbot answers questions. An agent takes actions." -- the distinction that matters

---

## Key Topics

- **What agents are** -- AI that reasons, plans, and acts
- **Tool use / function calling** -- letting AI trigger your code
- **The agent loop** -- how agents think step by step
- **Building tools** -- defining what the agent can do
- **Multi-step reasoning** -- agents that plan before acting
- **Safety and control** -- keeping agents from going off the rails
- **Practical agent patterns** -- common architectures that work

---

## Why This Chapter Matters

Everything you have built so far follows a simple pattern: user sends input, AI sends text back. That is useful, but limited. An **agent** breaks out of that box. It can look up data, call APIs, update databases, send emails, and chain multiple operations together -- all guided by AI reasoning.

Agents are how AI goes from "a feature that generates text" to "a system that solves problems." This chapter teaches you how to build them safely and effectively.

---

## Chatbots vs. Agents

```
CHATBOT:
  User: "What is the weather in London?"
  AI:   "I don't have access to real-time weather data,
         but London typically..."
  (Makes something up or admits it cannot help.)

AGENT:
  User: "What is the weather in London?"
  AI thinks: "I should use the weather tool."
  AI calls: getWeather({ city: "London" })
  Tool returns: { temp: 12, condition: "cloudy", wind: "15 mph" }
  AI:   "It is currently 12°C and cloudy in London,
         with winds at 15 mph."
  (Uses real data from a real API.)
```

```
THE KEY DIFFERENCE

  Chatbot: Input -> AI -> Text output
  Agent:   Input -> AI -> Tool calls -> Results -> AI -> Output
                     ^                                |
                     |________________________________|
                          (loop until done)
```

---

## Tool Use / Function Calling

**Tool use** (also called function calling) lets you define functions that the AI can choose to call. The AI does not execute the code -- it returns a structured request saying "I want to call this function with these arguments." Your code executes it and sends the result back.

### Defining Tools

```javascript
// Define tools the AI can use
const tools = [
  {
    name: "get_weather",
    description: "Get the current weather for a city",
    input_schema: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "The city name, e.g. 'London' or 'New York'",
        },
      },
      required: ["city"],
    },
  },
  {
    name: "search_products",
    description: "Search the product catalog by keyword",
    input_schema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search keywords",
        },
        category: {
          type: "string",
          description: "Optional category filter",
          enum: ["electronics", "books", "clothing", "all"],
        },
        max_results: {
          type: "number",
          description: "Maximum number of results (default 5)",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "create_order",
    description: "Create a new order for a customer",
    input_schema: {
      type: "object",
      properties: {
        product_id: { type: "string" },
        quantity: { type: "number" },
        customer_id: { type: "string" },
      },
      required: ["product_id", "quantity", "customer_id"],
    },
  },
];
```

### Calling the API with Tools

```javascript
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

async function callWithTools(userMessage) {
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: "You are a helpful shopping assistant.",
    tools: tools,
    messages: [{ role: "user", content: userMessage }],
  });

  return response;
}

// The response might look like:
// {
//   content: [
//     {
//       type: "tool_use",
//       id: "call_123",
//       name: "search_products",
//       input: { query: "wireless headphones", category: "electronics" }
//     }
//   ],
//   stop_reason: "tool_use"
// }
```

### Executing Tools

The AI tells you **what** to call. You execute it and send the result back.

```javascript
// Tool implementations (your actual code)
const toolImplementations = {
  get_weather: async ({ city }) => {
    const res = await fetch(
      `https://api.weather.example/current?city=${encodeURIComponent(city)}`
    );
    return await res.json();
  },

  search_products: async ({ query, category = "all", max_results = 5 }) => {
    const products = await db.products.search(query, category, max_results);
    return products;
  },

  create_order: async ({ product_id, quantity, customer_id }) => {
    const order = await db.orders.create({
      productId: product_id,
      quantity,
      customerId: customer_id,
    });
    return { orderId: order.id, status: "created" };
  },
};

// Execute a tool call from the AI
async function executeTool(toolName, toolInput) {
  const implementation = toolImplementations[toolName];

  if (!implementation) {
    return { error: `Unknown tool: ${toolName}` };
  }

  try {
    const result = await implementation(toolInput);
    return result;
  } catch (error) {
    return { error: error.message };
  }
}
```

---

## The Agent Loop

An agent is not a single API call. It is a **loop** that continues until the AI decides it has enough information to give a final answer.

```javascript
async function agentLoop(userMessage) {
  // Build initial conversation
  const messages = [{ role: "user", content: userMessage }];

  // Loop until the AI gives a final text response
  while (true) {
    // Call the AI
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: "You are a helpful shopping assistant with access to tools.",
      tools: tools,
      messages: messages,
    });

    // Check if the AI wants to use a tool
    if (response.stop_reason === "tool_use") {
      // Add the AI's response to the conversation
      messages.push({ role: "assistant", content: response.content });

      // Execute each tool call
      const toolResults = [];
      for (const block of response.content) {
        if (block.type === "tool_use") {
          console.log(`Calling tool: ${block.name}`, block.input);
          const result = await executeTool(block.name, block.input);

          toolResults.push({
            type: "tool_result",
            tool_use_id: block.id,
            content: JSON.stringify(result),
          });
        }
      }

      // Send tool results back to the AI
      messages.push({ role: "user", content: toolResults });

      // Continue the loop -- AI will process results
      // and either call more tools or give a final answer
    } else {
      // AI gave a final text response -- we are done
      const textContent = response.content.find((b) => b.type === "text");
      return textContent?.text || "No response generated.";
    }
  }
}
```

### How the Loop Works

```
AGENT LOOP EXAMPLE

  User: "Find me wireless headphones under $50
         and order the best-rated one"

  LOOP ITERATION 1:
    AI thinks: "I need to search for headphones first"
    AI calls: search_products({
      query: "wireless headphones",
      category: "electronics"
    })
    Your code: Executes search, returns 5 products
    AI receives: Product list with prices and ratings

  LOOP ITERATION 2:
    AI thinks: "The SoundPro X2 at $39.99 has the
                highest rating (4.7). I should order it."
    AI calls: create_order({
      product_id: "SP-X2-001",
      quantity: 1,
      customer_id: "user_456"
    })
    Your code: Creates the order, returns confirmation
    AI receives: { orderId: "ORD-789", status: "created" }

  LOOP ITERATION 3 (final):
    AI thinks: "I have the order confirmation"
    AI responds: "I found the SoundPro X2 wireless
                  headphones for $39.99 (rated 4.7/5)
                  and placed an order for you.
                  Order ID: ORD-789."

  Loop ends -- final text response returned to user.
```

---

## Building Good Tools

Tool design is like API design (Chapter 16). Good tools are clear, focused, and well-documented.

### Tool Design Principles

```
GOOD TOOL DESIGN

  1. SINGLE RESPONSIBILITY
     Each tool does one thing well.
     BAD:  "manage_everything" (too broad)
     GOOD: "search_products", "get_product_details",
           "create_order" (focused)

  2. CLEAR DESCRIPTIONS
     The AI reads descriptions to decide when to use tools.
     BAD:  description: "Does stuff with products"
     GOOD: description: "Search the product catalog by
            keyword. Returns product name, price, rating,
            and availability."

  3. EXPLICIT PARAMETERS
     Name and describe every parameter.
     Include types, defaults, and examples.

  4. USEFUL RETURN VALUES
     Return enough data for the AI to continue.
     BAD:  return { success: true }
     GOOD: return { orderId, status, estimatedDelivery }

  5. GRACEFUL ERRORS
     Return error messages, not stack traces.
     The AI needs to understand what went wrong
     to tell the user or try a different approach.
```

### Example: Well-Designed Tool Set

```javascript
const customerServiceTools = [
  {
    name: "lookup_order",
    description: `Look up a customer order by order ID or email address.
      Returns order details including items, status, tracking number,
      and estimated delivery date. Use this when a customer asks about
      an existing order.`,
    input_schema: {
      type: "object",
      properties: {
        order_id: {
          type: "string",
          description: "Order ID (format: ORD-XXXXX)",
        },
        email: {
          type: "string",
          description: "Customer email (alternative to order_id)",
        },
      },
      // At least one is required -- described in the description
    },
  },
  {
    name: "initiate_return",
    description: `Start a return process for an order. Creates a return
      label and updates the order status. Only use after confirming the
      return with the customer. Returns the return label URL and
      return ID.`,
    input_schema: {
      type: "object",
      properties: {
        order_id: { type: "string" },
        reason: {
          type: "string",
          enum: ["defective", "wrong_item", "changed_mind", "other"],
        },
        items: {
          type: "array",
          items: { type: "string" },
          description: "Product IDs to return (subset of the order)",
        },
      },
      required: ["order_id", "reason", "items"],
    },
  },
  {
    name: "check_inventory",
    description: `Check if a product is in stock and available for
      immediate shipping. Returns quantity available and estimated
      restock date if out of stock.`,
    input_schema: {
      type: "object",
      properties: {
        product_id: { type: "string" },
      },
      required: ["product_id"],
    },
  },
];
```

---

## Safety and Control

Agents can take real actions -- create orders, send emails, modify data. Safety is not optional.

### Principle: Human in the Loop

```
SAFETY LEVELS

  LEVEL 1: READ-ONLY TOOLS (safe to automate)
    - Search products
    - Look up orders
    - Check inventory
    - Get weather
    The agent can call these freely.

  LEVEL 2: LOW-RISK ACTIONS (automate with logging)
    - Add items to cart
    - Save preferences
    - Create draft messages
    Log every action. Allow undo.

  LEVEL 3: HIGH-RISK ACTIONS (require confirmation)
    - Place orders
    - Send emails
    - Modify account settings
    - Process refunds
    ALWAYS confirm with the user before executing.
```

### Implementation

```javascript
// Define risk levels for each tool
const toolRiskLevels = {
  search_products: "read_only",
  lookup_order: "read_only",
  check_inventory: "read_only",
  add_to_cart: "low_risk",
  create_order: "high_risk",
  initiate_return: "high_risk",
  send_email: "high_risk",
};

// Uses systemPrompt and tools defined earlier in this chapter
async function agentLoopWithSafety(userMessage, onConfirmNeeded) {
  const messages = [{ role: "user", content: userMessage }];

  while (true) {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      tools: tools,
      messages: messages,
    });

    if (response.stop_reason === "tool_use") {
      messages.push({ role: "assistant", content: response.content });

      const toolResults = [];

      for (const block of response.content) {
        if (block.type === "tool_use") {
          const riskLevel = toolRiskLevels[block.name] || "high_risk";

          // High-risk actions need user confirmation
          if (riskLevel === "high_risk") {
            const confirmed = await onConfirmNeeded({
              tool: block.name,
              args: block.input,
              message: `The assistant wants to ${block.name}. Allow?`,
            });

            if (!confirmed) {
              toolResults.push({
                type: "tool_result",
                tool_use_id: block.id,
                content: JSON.stringify({
                  error: "User declined this action.",
                }),
              });
              continue;
            }
          }

          // Execute the tool
          const result = await executeTool(block.name, block.input);

          // Log all actions
          await logAgentAction(block.name, block.input, result, riskLevel);

          toolResults.push({
            type: "tool_result",
            tool_use_id: block.id,
            content: JSON.stringify(result),
          });
        }
      }

      messages.push({ role: "user", content: toolResults });
    } else {
      const textContent = response.content.find((b) => b.type === "text");
      return textContent?.text || "No response generated.";
    }
  }
}
```

### Guardrails

```javascript
// Limit iterations to prevent infinite loops
const MAX_ITERATIONS = 10;

// Uses systemPrompt and tools defined earlier in this chapter
async function agentLoopWithLimits(userMessage) {
  const messages = [{ role: "user", content: userMessage }];
  let iterations = 0;

  while (iterations < MAX_ITERATIONS) {
    iterations++;
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      tools: tools,
      messages: messages,
    });

    if (response.stop_reason !== "tool_use") {
      const textContent = response.content.find((b) => b.type === "text");
      return textContent?.text || "No response generated.";
    }

    // Process tool calls...
    messages.push({ role: "assistant", content: response.content });

    const toolResults = [];
    for (const block of response.content) {
      if (block.type === "tool_use") {
        const result = await executeTool(block.name, block.input);
        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: JSON.stringify(result),
        });
      }
    }

    messages.push({ role: "user", content: toolResults });
  }

  return "I have been working on this for a while and want to "
    + "check in. Can you clarify what you need?";
}
```

---

## Common Agent Patterns

### Pattern 1: RAG Agent

Combines RAG (Chapter 26) with tool use. The agent decides when to search the knowledge base.

```javascript
const ragTools = [
  {
    name: "search_knowledge_base",
    description: "Search internal documentation and policies",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What to search for" },
      },
      required: ["query"],
    },
  },
  {
    name: "search_order_history",
    description: "Search a customer's order history",
    input_schema: {
      type: "object",
      properties: {
        customer_id: { type: "string" },
        date_range: { type: "string", description: "e.g., 'last 30 days'" },
      },
      required: ["customer_id"],
    },
  },
];

// The agent decides WHEN to search and WHAT to search for.
// Much more flexible than hardcoded RAG pipelines.
```

### Pattern 2: Multi-Step Workflow Agent

An agent that completes a multi-step process, making decisions along the way.

```javascript
const workflowSystemPrompt = `You are an onboarding assistant that helps
new employees set up their accounts and tools.

WORKFLOW:
1. Verify the employee's information using verify_employee
2. Create their email account using create_email
3. Add them to the appropriate team channels using add_to_channels
4. Generate their welcome packet using generate_welcome_packet
5. Summarize everything that was set up

Always complete all steps. If a step fails, explain what went wrong
and what the employee should do manually.`;

// The agent follows the workflow, handling errors and edge cases
// at each step, rather than following a rigid script.
```

### Pattern 3: Router Agent

An agent that routes requests to specialized sub-agents.

```javascript
const routerSystemPrompt = `You are a router that directs customer
requests to the right department.

DEPARTMENTS:
- "billing": Payment issues, invoices, refunds
- "technical": Product issues, bugs, how-to questions
- "sales": New purchases, upgrades, pricing

Analyze the customer's request and use the route_to_department tool
with the appropriate department. Include a summary of the issue.`;

const routerTools = [
  {
    name: "route_to_department",
    description: "Route the request to a specialized department agent",
    input_schema: {
      type: "object",
      properties: {
        department: {
          type: "string",
          enum: ["billing", "technical", "sales"],
        },
        summary: {
          type: "string",
          description: "Brief summary of the customer's issue",
        },
        priority: {
          type: "string",
          enum: ["low", "medium", "high"],
        },
      },
      required: ["department", "summary", "priority"],
    },
  },
];
```

---

## Putting It All Together

Here is a complete, production-style agent for a customer service application:

```javascript
// customer-service-agent.js
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

const SYSTEM_PROMPT = `You are a customer service agent for TechStore.

CAPABILITIES:
- Look up orders and account information
- Check product availability
- Initiate returns and exchanges
- Answer questions about products and policies

RULES:
- Be friendly, professional, and concise.
- Always verify the customer's identity before
  sharing order details (ask for order ID or email).
- Never make up information. Use your tools.
- For returns, always confirm the items and reason
  before initiating.
- If you cannot resolve an issue, offer to escalate
  to a human agent.`;

const TOOLS = [
  // ... tool definitions from above
];

class CustomerServiceAgent {
  constructor(customerId) {
    this.customerId = customerId;
    this.messages = [];
    this.maxIterations = 10;
  }

  async handleMessage(userMessage) {
    this.messages.push({ role: "user", content: userMessage });

    let iterations = 0;

    while (iterations < this.maxIterations) {
      iterations++;

      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        tools: TOOLS,
        messages: this.messages,
      });

      // Add assistant response to history
      this.messages.push({
        role: "assistant",
        content: response.content,
      });

      if (response.stop_reason !== "tool_use") {
        // Final response
        const text = response.content
          .find((b) => b.type === "text");
        return text?.text || "How else can I help?";
      }

      // Process tool calls
      const toolResults = [];
      for (const block of response.content) {
        if (block.type === "tool_use") {
          const result = await this.executeTool(
            block.name,
            block.input
          );

          toolResults.push({
            type: "tool_result",
            tool_use_id: block.id,
            content: JSON.stringify(result),
          });
        }
      }

      this.messages.push({ role: "user", content: toolResults });
    }

    return "Let me connect you with a human agent who "
      + "can help further.";
  }

  async executeTool(name, input) {
    // ... tool implementations
  }
}

// Usage in an Express route
router.post("/chat", async (req, res) => {
  const { message, sessionId } = req.body;

  // Get or create agent for this session
  const agent = getOrCreateAgent(sessionId);

  const response = await agent.handleMessage(message);

  res.json({ response });
});
```

---

## Key Takeaways

- **Agents are AI that acts, not just talks.** They use tools to search, create, update, and interact with real systems.

- **Tool use is structured.** You define tools with schemas. The AI decides when to call them and with what arguments. Your code executes them.

- **The agent loop is the core pattern.** Call AI, execute tools, send results back, repeat until the AI gives a final answer.

- **Design tools like APIs.** Single responsibility, clear descriptions, explicit parameters, useful return values.

- **Safety requires layers.** Risk-level classification, user confirmation for high-risk actions, iteration limits, and logging.

- **Common patterns solve common problems.** RAG agents for knowledge, workflow agents for processes, router agents for delegation.

- **Start simple.** Build a two-tool agent first. Add complexity only when you need it.

---

*Next up: Milestone Project 3 brings everything together -- you will build StudyBot, a full AI application with RAG, agents, and tool use.*

# Chapter 6: AI as Your Coding Partner

---

> "The best tool is the one that makes the person using it more capable, not the one that replaces them." -- Bret Victor

---

## Key Topics

- **The AI coding landscape** -- what tools exist and what they do
- **How large language models work** -- a builder's mental model
- **Setting up your AI tools** -- getting ready to code with AI
- **Prompt engineering for code** -- how to ask for what you want
- **The skill of verifying AI output** -- why trust but verify matters
- **When to use AI and when to think for yourself** -- finding the balance

---

## Why This Chapter Matters

Everything you have done so far -- understanding how computers work, setting up your environment, learning the terminal -- has been preparation. Starting in the next chapter, you will write real code. And from that point forward, you will have a partner.

AI coding assistants are the most significant change to software development since the invention of the code editor. They can generate code from natural language descriptions, explain unfamiliar code, debug errors, write tests, and suggest improvements. Used well, they make you dramatically faster and more capable. Used poorly, they become a crutch that prevents you from actually learning.

This chapter teaches you to use AI well. Not as a magic box you blindly trust, but as a collaborator whose output you understand, evaluate, and improve. The developers who thrive in the age of AI are not the ones who use AI the most -- they are the ones who use it the most *effectively*.

By the end of this chapter, you will have an AI coding tool set up and a clear framework for collaborating with it throughout the rest of this book.

---

## The AI Coding Landscape

The AI coding tool ecosystem has matured rapidly. Here is what exists and how the pieces fit together:

```
AI CODING TOOLS -- THE LANDSCAPE

  CHAT-BASED ASSISTANTS
  (You describe what you want, AI generates code)
  +--------------------------------------------+
  | Claude (Anthropic)  -- chat + coding       |
  | ChatGPT (OpenAI)    -- chat + coding       |
  | Gemini (Google)     -- chat + coding       |
  +--------------------------------------------+

  IN-EDITOR ASSISTANTS
  (AI suggests code as you type in your editor)
  +--------------------------------------------+
  | GitHub Copilot      -- VS Code extension   |
  | Cursor              -- AI-native editor    |
  | Codeium             -- free VS Code ext    |
  +--------------------------------------------+

  TERMINAL-BASED AGENTS
  (AI that can read, write, and run code)
  +--------------------------------------------+
  | Claude Code         -- terminal AI agent   |
  | GitHub Copilot CLI  -- terminal assistant  |
  | Aider               -- terminal AI agent   |
  +--------------------------------------------+
```

Each category serves a different purpose:

**Chat-based assistants** are general-purpose AI tools that happen to be very good at code. You paste code in, describe what you want, and get code back. Think of them as a very knowledgeable colleague you can message at any time.

**In-editor assistants** live inside your code editor and suggest completions as you type. They feel like aggressive autocomplete -- you start writing a function, and the AI suggests the rest. They also have chat interfaces for longer conversations.

**Terminal-based agents** are the newest category. They run in your terminal and can actually read your project files, write code, run commands, and make changes across multiple files. They are the most powerful but also the most advanced.

### What We Will Use

For this book, you need at minimum **one chat-based assistant** and **one in-editor assistant**. Here is what we recommend:

- **Claude** (claude.ai) as your chat-based assistant -- it excels at explaining concepts, generating code, and debugging. Create a free account at claude.ai.
- **VS Code with GitHub Copilot** or **Cursor** as your in-editor assistant -- for real-time code suggestions as you type.

If you want the full experience, also set up **Claude Code** as a terminal agent -- it can read your entire project and make coordinated changes across files. But this is optional for now.

> **Cost note:** Claude offers a free tier. GitHub Copilot has a free tier for students and open-source contributors, and a paid plan for others. Cursor has a free tier with limited AI usage. You can learn everything in this book using free tiers.

---

## How Large Language Models Work

You do not need to understand the math behind AI to use it effectively. But having a mental model of what is happening inside these tools will make you a much better collaborator.

### The 30-Second Version

A large language model (LLM) is a program that predicts the next word (or "token") in a sequence, based on all the text it has seen during training.

That is it. It is not thinking. It is not reasoning in the way humans do. It is predicting what text is most likely to come next, based on patterns it learned from billions of pages of text, code, documentation, and conversations.

The reason this produces useful code is that the model has seen so many examples of well-written code, documentation, and explanations that its predictions are remarkably good. To put the scale in perspective: a large language model is trained on more text than you could read if you started at birth and read 24 hours a day for several thousand years. When you ask it to "write a function that sorts a list," it has seen thousands of examples of sorting functions and can generate one that is usually correct.

### Tokens and Context Windows

LLMs do not process text as words -- they process **tokens**. A token is roughly 3/4 of a word, though some short words are one token and some long or unusual words are split into multiple tokens.

```
TOKENS -- HOW AI READS TEXT

  "Hello, world!" = 4 tokens
  [Hello] [,] [ world] [!]

  "function calculateTotal(items) {"
  = ~6 tokens
  [function] [ calculate] [Total] [(] [items] [) {]
```

Why does this matter? Because every LLM has a **context window** -- a maximum number of tokens it can process at once. This includes both your input (your question, any code you paste) and the AI's output (its response).

```
CONTEXT WINDOWS (as of this writing)

  Claude:       200,000 tokens
  GPT-4o:       128,000 tokens
  Gemini:     1,000,000 tokens

  200,000 tokens is roughly:
  - 150,000 words
  - 500 pages of text
  - An entire medium-sized codebase

  (These numbers grow with each model release.
   Check each tool's docs for current limits.)
```

Practical implications:
- You can paste large amounts of code and ask the AI to analyze or modify it
- If a conversation gets very long, the AI may "forget" things from earlier in the conversation
- When using terminal agents that read your project files, the context window determines how much of your project the AI can consider at once

### Temperature: Creativity vs. Consistency

LLMs have a setting called **temperature** that controls how "creative" or "random" their output is:

- **Low temperature (0-0.3):** More predictable, deterministic output. Good for code generation where you want correct, conventional solutions.
- **High temperature (0.7-1.0):** More varied, creative output. Good for brainstorming or generating multiple approaches.

In plain English: low temperature means the AI gives you the "safest" answer; high temperature means it takes more creative risks. Most coding tools set temperature low by default. You rarely need to adjust this, but knowing it exists helps you understand why the same prompt can sometimes produce different results.

---

## Setting Up Your AI Tools

### Option 1: Claude (Chat-Based)

1. Go to **claude.ai**
2. Create a free account
3. Start a new conversation

That is it. You now have access to one of the most capable coding assistants available. You can paste code, ask questions, and get help with anything you will encounter in this book.

### Option 2: GitHub Copilot in VS Code

1. Go to **github.com/features/copilot** and sign up
2. In VS Code, open the Extensions panel (Ctrl+Shift+X)
3. Search for "GitHub Copilot" and install it
4. Sign in with your GitHub account when prompted

Once installed, Copilot will automatically suggest code as you type. Suggestions appear as grayed-out text. Press **Tab** to accept a suggestion, or keep typing to ignore it.

### Option 3: Cursor (AI-Native Editor)

1. Download from **cursor.com**
2. Install it (it replaces or runs alongside VS Code)
3. Sign up for a Cursor account

Cursor is a fork of VS Code with AI deeply integrated. It has an inline chat (Ctrl+K), a sidebar chat (Ctrl+L), and can edit code across multiple files. If you want the most integrated AI experience, Cursor is the way to go.

### Option 4: Claude Code (Terminal Agent)

If you want an AI that can read, edit, and run your code directly:

1. Install via npm (the package manager you set up in Chapter 4): `npm install -g @anthropic-ai/claude-code`
2. Run `claude` in your terminal to start
3. Sign in with your Anthropic account

Claude Code operates in your terminal and has access to your project files. You can ask it to create files, debug code, run tests, and make changes across your project. It is the most powerful option but also the most advanced -- consider adding it after you are comfortable with the chat-based workflow.

> **Start simple.** If you are brand new, start with Claude (chat) and Copilot (in-editor). You can always add more tools later. The most important thing is to start *using* AI assistance from day one, even if it is just a browser tab with claude.ai open.

---

## Prompt Engineering for Code

**Prompt engineering** is the skill of writing requests (prompts) that get useful results from AI. For code, this comes down to a few principles.

### Be Specific About What You Want

Bad prompt:
```
Make a function
```

Good prompt:
```
Write a JavaScript function called calculateTip
that takes a bill amount (number) and a tip
percentage (number), and returns the tip amount.
Include input validation for negative numbers.
```

The more context you give, the better the output. Include:
- The **language** (JavaScript, Python, etc.)
- The **function name** and **parameters**
- The **expected behavior**
- Any **edge cases** to handle

### Provide Context

When asking about existing code, paste the relevant code and explain the situation:

```
Here is my function:

function getUser(id) {
  const response = fetch('/api/users/' + id);
  return response.json();
}

This function is not working. I am getting
"response.json is not a function." The API
returns JSON and works correctly when I test
it in the browser.

What is wrong and how do I fix it?
```

This gives the AI everything it needs: the code, the error, what you expected, and what actually happened.

### Ask for Explanations, Not Just Code

One of the most valuable things AI can do is *teach*. Do not just ask for code -- ask for understanding:

```
Explain this code line by line. I am a beginner
and do not understand what .map() does:

const names = users.map(user => user.name);
```

Or:

```
Write a function that reverses a string in Python.
Then explain how it works step by step, as if I
have never seen Python before.
```

This transforms AI from a code generator into a tutor -- and that is where the real learning happens.

### Iterate and Refine

Your first prompt rarely produces the perfect result. This is normal. Treat the conversation as iterative:

```
First prompt:
"Write a function that validates an email address"

AI generates a basic regex-based validator.

Follow-up:
"This looks good. Can you also handle these cases:
- Emails with plus signs (josh+test@gmail.com)
- Emails with multiple dots in the domain
- Return a specific error message instead of
  just true/false"

AI refines the function.

Follow-up:
"Now write 5 test cases for this function,
including edge cases."
```

Each round gets you closer to what you need. The AI remembers the conversation context, so you can build on previous responses.

### The Prompt Framework

For most coding requests, this structure works well:

```
THE CODE PROMPT FRAMEWORK

  1. CONTEXT: What language, framework, or
     project is this for?

  2. TASK: What specifically do you want?
     (be precise)

  3. CONSTRAINTS: Any requirements, edge
     cases, or style preferences?

  4. EXAMPLES: What should the input and
     output look like?

  5. EXPLANATION: Do you want the code
     explained? At what level of detail?
```

You do not need all five for every prompt, but the more you include, the better the result.

> **The difference in practice:** A beginner who types "make a website" gets generic, unhelpful boilerplate. A beginner who types "Create a single HTML page with a heading, a paragraph of placeholder text, and a blue button that shows an alert when clicked. Use modern CSS with Flexbox to center everything vertically" gets exactly what they need. The AI is only as good as your prompt -- and prompting well is a skill that improves fast with practice.

---

## The Skill of Verifying AI Output

This is the most important section in this chapter.

AI coding assistants produce impressive output. They generate code that looks correct, reads well, and often runs without errors. But **they are not always right.** AI can and does:

- Generate code that looks correct but has subtle bugs
- Use outdated APIs or deprecated methods (every model has a **knowledge cutoff** -- a date beyond which it has no training data, so it may not know about the latest library versions)
- Produce code that works for the example case but fails on edge cases
- Confidently explain something incorrectly
- "Hallucinate" functions or libraries that do not exist

**You are the developer. The AI is the assistant.** Your job is to understand, verify, and take responsibility for every line of code that goes into your project.

### How to Verify AI-Generated Code

**1. Read it.** This sounds obvious, but many people paste AI code without reading it. Read every line. If you do not understand something, ask the AI to explain it.

**2. Test it.** Run the code. Try different inputs, including edge cases. Does it handle empty inputs? Negative numbers? Very large values?

**3. Question the approach.** Is this the right way to solve the problem? Are there simpler alternatives? Ask the AI: "Is there a simpler way to do this?" or "What are the trade-offs of this approach?"

**4. Check for common mistakes:**

```
AI CODE VERIFICATION CHECKLIST

  [ ] Does the logic handle edge cases?
      (empty arrays, null values, zero)
  [ ] Are error cases handled?
      (network failures, invalid input)
  [ ] Does it use up-to-date APIs?
      (check docs if unsure)
  [ ] Is it secure?
      (no hardcoded secrets, no SQL injection)
  [ ] Does it actually run?
      (copy, paste, execute)
  [ ] Do I understand every line?
      (if not, ask the AI to explain)
```

### Building Verification Intuition

As a beginner, you will not be able to spot every bug in AI-generated code. That is fine. The important thing is to build the *habit* of verification. As your skills grow (through the rest of this book), your ability to evaluate AI output will grow with them.

The paradox of AI-assisted learning is this: **you need to understand code to verify AI output, but AI helps you learn to understand code.** The way through this paradox is to always ask "why" -- not just "give me the code," but "explain this code to me." Use AI as a teacher, not just a code generator.

---

## When to Use AI and When to Think

AI is a tool, not a replacement for learning. Here is a framework for when to use it and when to work independently:

```
WHEN TO USE AI

  +------------------------------------------+
  |  USE AI FOR:                              |
  |                                           |
  |  - Generating boilerplate code            |
  |  - Explaining unfamiliar syntax or APIs   |
  |  - Debugging error messages               |
  |  - Writing test cases                     |
  |  - Refactoring existing code              |
  |  - Answering "how do I..." questions      |
  |  - Getting unstuck when you've been       |
  |    stuck for more than 15 minutes         |
  +------------------------------------------+

  +------------------------------------------+
  |  THINK FOR YOURSELF FIRST:                |
  |                                           |
  |  - Designing your program's architecture  |
  |  - Understanding WHY code works           |
  |  - Solving logic problems (try first)     |
  |  - Reading error messages (try first)     |
  |  - Learning new concepts (read, then ask) |
  |  - Making decisions about trade-offs      |
  +------------------------------------------+
```

### The 15-Minute Rule

When you are stuck on something, try to solve it yourself for 15 minutes before asking AI. This is not about suffering -- it is about building problem-solving skills. The struggle of working through a problem builds neural pathways that passive consumption does not.

After 15 minutes, if you are still stuck, asking AI is the right call. But ask in a way that helps you learn:

- Instead of "fix this code," ask "this code is not working -- can you help me understand why?"
- Instead of "write this feature," ask "what approach should I take for this feature? Walk me through the steps."

### The Learning Ladder

As you progress through this book, your relationship with AI will evolve:

```
YOUR AI JOURNEY

  Chapters 7-11 (Learning to code):
  AI as TUTOR
  "Explain this to me. Why does this work?"
  Heavy use for learning, light for generating.

  Chapters 12-18 (Building for the web):
  AI as PAIR PROGRAMMER
  "Help me build this. Review my approach."
  Balanced use -- you drive, AI assists.

  Chapters 19-22 (Professional practices):
  AI as PRODUCTIVITY TOOL
  "Generate the boilerplate. Write the tests."
  You handle architecture, AI handles routine.

  Chapters 23-27 (Building with AI):
  AI as BUILDING MATERIAL
  You build AI into your own applications.
  Full circle: from using AI to creating with AI.
```

---

## Your First AI-Assisted Task

Let us put this into practice. Open your AI tool of choice (Claude, ChatGPT, or the chat panel in Cursor) and try this:

```
Prompt:

I am a complete beginner learning to code.
I just installed Node.js and Python.

Can you give me a simple "hello world" example
in both JavaScript and Python, show me how to
run each one from the terminal, and explain
what each line does?
```

The AI should give you:
1. A JavaScript file and a Python file
2. Commands to run each one
3. Line-by-line explanations

This is exactly the kind of task that makes AI invaluable for beginners: taking a simple concept and explaining it clearly, in context, at your level. You will do this many times throughout the next few chapters.

> **Try it now.** Actually send this prompt. Read the response. Create the files the AI suggests. Run them in your terminal. If something does not work, paste the error back to the AI and ask for help. This loop -- prompt, read, run, debug -- is the workflow you will use for the rest of this book.

---

## AI Ethics and Honesty

A brief but important note. When using AI to help you code:

**If you are learning:** Use AI as much as you need to understand concepts. There is no "cheating" when the goal is learning. But always make sure you understand the code, not just that it runs.

**If you are working professionally:** Be transparent about AI use. Understand your company's policies. Review all AI-generated code as carefully as you would review code from a junior colleague.

**If you are building a portfolio:** Build things that you understand fully. An interviewer who asks "how does this work?" will quickly discover whether you understand your own project.

The goal is not to hide that you use AI -- it is to use AI in a way that makes you genuinely more capable, not just more productive.

---

## Key Takeaways

- **AI coding tools come in three categories:** chat-based assistants (Claude, ChatGPT), in-editor assistants (Copilot, Cursor), and terminal agents (Claude Code). Start with at least one chat tool and one editor tool.

- **LLMs predict text based on patterns.** They do not "think" -- they generate the most likely next token based on training data. Understanding this helps you use them effectively and recognize their limitations.

- **Good prompts are specific, contextual, and iterative.** Include the language, the task, constraints, and examples. Refine through follow-up messages rather than expecting perfection on the first try.

- **Always verify AI output.** Read every line, test the code, question the approach, and check for common mistakes. You are the developer; the AI is the assistant.

- **Use the 15-minute rule.** Try to solve problems yourself first, then ask AI. This builds real skill. When you do ask, ask for explanations, not just solutions.

- **Your relationship with AI will evolve.** It starts as a tutor, becomes a pair programmer, and eventually becomes building material for your own applications. Each stage requires deeper understanding.

- **The best AI users are the ones who understand the fundamentals.** Everything you learned in Part I -- how computers work, how the OS manages resources, how the internet connects everything -- makes you a better collaborator with AI, not a less relevant one. When an AI generates code that calls an API, you know what that means (Chapter 3). When it writes a file to disk, you understand what is happening at the OS level (Chapter 2). That understanding is your edge.

---

*This concludes Part II: Setting Up Your Workshop. You have a professional development environment, terminal skills, and an AI coding partner. In Part III, you write your first code. Let us build something.*

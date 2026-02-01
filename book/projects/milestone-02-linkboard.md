# Milestone Project 2: LinkBoard (Full-Stack Bookmarking App)

---

## What You Will Build

A full-stack web application where users can save, organize, tag, and search bookmarks. Each saved link gets an **AI-generated description and tags** -- your first time calling an AI API programmatically.

```
LINKBOARD -- FEATURE SUMMARY

  - User registration and login (Auth.js)
  - Save bookmarks with URL, title, notes
  - AI auto-generates descriptions and tags
  - Organize with folders and tags
  - Full-text search across bookmarks
  - Responsive React frontend
  - Express API backend
  - PostgreSQL database with Prisma
  - Deployed live to the internet
```

---

## Tech Stack

```
ARCHITECTURE

  React (Vite)     Frontend UI
       |
       | HTTP/JSON
       v
  Express.js       API server
       |
       | Prisma ORM
       v
  PostgreSQL       Database
       |
  Claude API       AI descriptions/tags
```

---

## Skills Practiced

```
SKILLS MAP

  Ch 12: HTML/CSS for layout and styling
  Ch 13: Fetch API for client-server communication
  Ch 14: React components, state, useEffect
  Ch 15: UX design, responsive layout
  Ch 16: Express routes, middleware, REST API
  Ch 17: PostgreSQL, Prisma, migrations
  Ch 18: Authentication with Auth.js
  New:   Calling Claude API for AI features
```

---

## Database Schema

```
// prisma/schema.prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  bookmarks Bookmark[]
  folders   Folder[]
}

model Bookmark {
  id          String   @id @default(cuid())
  url         String
  title       String
  description String?  // AI-generated
  notes       String?
  tags        Tag[]
  folder      Folder?  @relation(
    fields: [folderId], references: [id])
  folderId    String?
  user        User     @relation(
    fields: [userId], references: [id])
  userId      String
  createdAt   DateTime @default(now())
}

model Folder {
  id        String     @id @default(cuid())
  name      String
  bookmarks Bookmark[]
  user      User       @relation(
    fields: [userId], references: [id])
  userId    String
}

model Tag {
  id        String     @id @default(cuid())
  name      String     @unique
  bookmarks Bookmark[]
}
```

---

## Key Implementation Steps

1. **Set up the project** -- Vite + React frontend, Express backend, PostgreSQL with Prisma
2. **Build the API** -- CRUD endpoints for bookmarks, folders, and tags
3. **Add authentication** -- Auth.js with GitHub OAuth
4. **Build the React UI** -- bookmark list, add form, search, folder sidebar
5. **Integrate AI** -- call Claude API to generate descriptions and tags for saved URLs
6. **Style and polish** -- Tailwind CSS, responsive design, loading states
7. **Deploy** -- frontend to Vercel, backend to Railway (preview of Chapter 20)

---

## The AI Integration

When a user saves a bookmark, your backend calls the Claude API:

```
// services/ai.js
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();
// Reads ANTHROPIC_API_KEY from env

async function generateBookmarkMeta(url, title) {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 200,
    messages: [{
      role: "user",
      content: `Given this bookmark:
URL: ${url}
Title: ${title}

Generate a 1-sentence description and
3-5 relevant tags. Return JSON:
{"description": "...", "tags": ["...",...]}`
    }],
  });

  return JSON.parse(message.content[0].text);
}
```

This is the same pattern you will use extensively in Part VI -- calling an AI API, sending a prompt, and parsing the structured response.

---

## Stretch Goals

1. **Import bookmarks** from browser export files
2. **Share bookmark collections** via public URLs
3. **Browser extension** that saves the current page with one click
4. **Reading list mode** with "read/unread" status
5. **AI-powered search** that finds bookmarks by meaning, not just keywords

---

*You have now built a full-stack web application with AI integration. Part V teaches the professional practices that make your code maintainable, deployable, and collaborative: Git, deployment, testing, and code quality.*

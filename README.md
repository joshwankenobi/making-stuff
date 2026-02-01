# Making Stuff

**A Complete Guide to Building Software — From Zero to AI-Powered Applications**

A free, open-source programming book that takes you from "what is a computer?" to building full-stack AI applications with RAG, embeddings, and autonomous agents.

---

## Who This Book Is For

- Complete beginners with zero programming experience
- Self-taught developers who want to fill in gaps
- Anyone curious about building software in the age of AI

No CS degree required. No prior coding experience assumed.

## What You'll Learn

| Part | Chapters | Topics |
|------|----------|--------|
| **I. Foundations** | 1–3 | How computers work, operating systems, the internet |
| **II. Setting Up** | 4–6 | Dev environment, terminal, AI as your coding partner |
| **III. Learning to Code** | 7–11 | JavaScript fundamentals, functions, data structures, debugging |
| **IV. Building for the Web** | 12–18 | HTML/CSS, React, Node.js, databases, auth |
| **V. Professional Practices** | 19–22 | Git, deployment, testing, code quality |
| **VI. Building with AI** | 23–27 | AI APIs, prompt engineering, RAG, embeddings, agents |
| **VII. What Comes Next** | 28–29 | Career paths, continuous learning |

Plus **3 milestone projects** that tie everything together:

1. **Personal Dashboard** — A CLI app using APIs, file I/O, and JSON
2. **LinkBoard** — A full-stack bookmarking app with AI-generated tags
3. **StudyBot** — An AI study assistant with RAG, vector search, and agent tool use

## Reading the Book

### Online (Markdown)

Browse the chapters directly on GitHub — start with [`book/part-i/part-i-intro.md`](book/part-i/part-i-intro.md).

### On Kindle / E-Reader (HTML)

Generate a single HTML file you can send to your Kindle:

```bash
npm install
node build-kindle.js
```

This creates `making-stuff.html` — email it to your Kindle's Send-to-Kindle address, or use [Calibre](https://calibre-ebook.com/) to convert to `.epub` / `.mobi`.

## Book Structure

```
book/
├── part-i/          Foundations (Ch 1–3)
├── part-ii/         Setting Up (Ch 4–6)
├── part-iii/        Learning to Code (Ch 7–11)
├── part-iv/         Building for the Web (Ch 12–18)
├── part-v/          Professional Practices (Ch 19–22)
├── part-vi/         Building with AI (Ch 23–27)
├── part-vii/        What Comes Next (Ch 28–29)
├── projects/        Milestone Projects 1–3
└── appendices/      Reference cards (A–E)
```

## Tech Stack Covered

- **Languages:** JavaScript, Python (intro), SQL, HTML/CSS
- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Databases:** PostgreSQL, Prisma ORM, Pinecone (vector DB)
- **AI:** Claude API, OpenAI Embeddings API, RAG, agents, tool use
- **Tools:** Git, GitHub, VS Code, terminal, deployment (Vercel, Railway)

## Contributing

Found a typo, bug in a code example, or have a suggestion? Contributions are welcome.

1. Fork the repository
2. Create a branch (`git checkout -b fix/chapter-7-typo`)
3. Make your changes
4. Submit a pull request

Please keep PRs focused — one fix per PR is ideal.

## License

This book is released under the [MIT License](LICENSE). You're free to read, share, fork, remix, and build upon it.

---

Built with the help of [Claude](https://claude.ai).

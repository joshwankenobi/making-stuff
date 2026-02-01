# Chapter 16: Server-Side Development -- Building Your Backend

---

> "The backend is where the magic happens. The frontend is where it is revealed." -- Anonymous

---

## Key Topics

- **What a backend does** -- the server's role in a web application
- **Node.js + Express** -- building a server
- **Routes and endpoints** -- defining your API
- **Middleware** -- processing requests in a pipeline
- **Request and response** -- the data flowing through
- **REST API design** -- conventions that make APIs intuitive
- **Input validation** -- never trust user data
- **CORS** -- letting your frontend talk to your backend
- **Environment variables** -- configuration and secrets

---

## Why This Chapter Matters

In Chapter 3, you learned about the client-server model: your browser (client) sends requests, and a server sends responses. In Chapter 13, you used `fetch()` to make those requests. Now you build the other side -- the **server** that receives requests, processes them, and sends data back.

The backend is where your application's logic, data, and security live. It connects to databases (Chapter 17), authenticates users (Chapter 18), and in Part VI, calls AI APIs. Every full-stack application needs a backend, and understanding it transforms you from a frontend developer into a full-stack developer.

---

## Your First Express Server

**Express** is the most popular Node.js framework for building web servers. Install it:

```
$ mkdir my-server && cd my-server
$ npm init -y
$ npm install express
```

Create `server.js`:

```
import express from "express";
const app = express();
const PORT = 3000;

// Parse JSON request bodies
app.use(express.json());

// A simple route
app.get("/", (req, res) => {
  res.json({ message: "Hello from the API!" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

Run it: `node server.js`. Visit `http://localhost:3000` in your browser. You just built a web server.

---

## Routes and HTTP Methods

Routes define what your server does when it receives a request:

```
REST API ROUTES -- CONVENTION

  GET    /api/users       Get all users
  GET    /api/users/:id   Get one user
  POST   /api/users       Create a user
  PUT    /api/users/:id   Update a user
  DELETE /api/users/:id   Delete a user

  These are the same HTTP methods from
  Chapter 3. The pattern: noun (resource)
  + verb (HTTP method) = action.
```

```
// Express routes
app.get("/api/users", (req, res) => {
  res.json(users);
});

app.get("/api/users/:id", (req, res) => {
  const user = users.find(
    u => u.id === parseInt(req.params.id)
  );
  if (!user) {
    return res.status(404).json({
      error: "User not found"
    });
  }
  res.json(user);
});

app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  const newUser = {
    id: users.length + 1,
    name,
    email
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.delete("/api/users/:id", (req, res) => {
  const index = users.findIndex(
    u => u.id === parseInt(req.params.id)
  );
  if (index === -1) {
    return res.status(404).json({
      error: "User not found"
    });
  }
  users.splice(index, 1);
  res.status(204).send();
});
```

---

## Middleware

**Middleware** functions process requests before they reach your route handlers. They form a pipeline:

```
MIDDLEWARE PIPELINE

  Request -> [Logger] -> [Auth] -> [Route] -> Response

  Each middleware can:
  - Modify the request
  - Send a response (stopping the chain)
  - Call next() to pass to the next step
```

```
// Logging middleware
app.use((req, res, next) => {
  console.log(
    `${req.method} ${req.path}`
  );
  next();  // Pass to next handler
});

// Authentication middleware
function requireAuth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({
      error: "Not authenticated"
    });
  }
  next();
}

// Apply to specific routes
app.get("/api/profile", requireAuth, (req, res) => {
  res.json({ user: "Josh" });
});
```

---

## Input Validation

**Never trust data from the client.** Always validate:

```
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;

  // Validate required fields
  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required"
    });
  }

  // Validate email format (minimal check -- use a library in production)
  if (!email.includes("@")) {
    return res.status(400).json({
      error: "Invalid email address"
    });
  }

  // Validate length
  if (name.length > 100) {
    return res.status(400).json({
      error: "Name too long"
    });
  }

  // Data is valid -- proceed
  const user = { id: Date.now(), name, email };
  users.push(user);
  res.status(201).json(user);
});
```

---

## CORS

**CORS** (Cross-Origin Resource Sharing) controls which websites can call your API:

```
$ npm install cors

// In server.js
import cors from "cors";
app.use(cors());  // Allow all origins (dev)

// Or restrict to your frontend
app.use(cors({
  origin: "http://localhost:5173"
}));
```

Without CORS, your React app (running on port 5173) cannot call your Express API (running on port 3000).

---

## Environment Variables

Store configuration and secrets in environment variables, not in code (Chapter 4):

```
// .env file (NEVER commit this to Git)
PORT=3000
DATABASE_URL=postgres://localhost/myapp
API_KEY=sk-abc123...

// Access in Node.js
$ npm install dotenv
```

```
// server.js
import "dotenv/config";
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;
```

> **The .env file must be in your .gitignore.** Committing secrets to Git is one of the most common security mistakes. You will learn more about this in Chapter 18 and configure .gitignore properly in Chapter 19.

---

## Python Alternative: FastAPI

If you prefer Python, **FastAPI** is excellent:

```
# pip install fastapi uvicorn
from fastapi import FastAPI

app = FastAPI()

@app.get("/api/users")
async def get_users():
    return users

@app.post("/api/users")
async def create_user(name: str, email: str):
    user = {"id": len(users) + 1,
            "name": name, "email": email}
    users.append(user)
    return user
```

Run: `uvicorn main:app --reload`. FastAPI automatically generates API documentation at `/docs`.

---

## Key Takeaways

- **The backend processes requests and sends responses.** Express (Node.js) or FastAPI (Python) are the most common choices. Both follow the same patterns.

- **REST conventions make APIs predictable.** Use HTTP methods (GET, POST, PUT, DELETE) with noun-based URLs. Return appropriate status codes.

- **Middleware processes requests in a pipeline.** Use it for logging, authentication, CORS, and request parsing. Call `next()` to continue.

- **Always validate input.** Never trust data from the client. Check for required fields, valid formats, and reasonable lengths.

- **Environment variables store secrets.** Use `.env` files and `process.env` for configuration. Never commit secrets to Git.

---

*Next up: Chapter 17 introduces databases -- where your application's data lives permanently. You will learn SQL, set up PostgreSQL, and connect your backend to persistent storage.*

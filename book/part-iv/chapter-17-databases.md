# Chapter 17: Databases -- Storing and Retrieving Data

---

> "Data is the new oil. It is valuable, but if unrefined it cannot really be used." -- Clive Humby

---

## Key Topics

- **Why databases exist** -- the limitations of files
- **Relational database concepts** -- tables, rows, columns, relationships
- **SQL fundamentals** -- the language of databases
- **PostgreSQL setup** -- a production-ready database
- **Prisma ORM** -- interacting with databases from JavaScript
- **Database design basics** -- normalization and relationships
- **Migrations** -- evolving your database schema safely
- **NoSQL briefly** -- when to use MongoDB or similar

---

## Why This Chapter Matters

Until now, your data lived in JSON files or in memory. Both are fragile -- files have no query capabilities, and memory disappears when the server restarts. **Databases** solve this: they store data permanently, let you query it efficiently, enforce data integrity, and handle multiple users accessing data simultaneously.

Every production web application uses a database. Your backend (Chapter 16) is the bridge between your frontend and your database. In Part VI, you will store AI-generated content and vector embeddings in databases. This chapter gives you the foundation for all of it.

---

## Relational Database Concepts

A **relational database** stores data in **tables** -- like spreadsheets with strict rules:

```
USERS TABLE

  id | name    | email            | created_at
  ---|---------|------------------|----------
  1  | Josh    | josh@example.com | 2025-01-15
  2  | Sara    | sara@example.com | 2025-01-16
  3  | Alex    | alex@example.com | 2025-01-17

POSTS TABLE

  id | title        | user_id | content
  ---|--------------|---------|--------
  1  | Hello World  | 1       | My first...
  2  | React Tips   | 1       | Here are...
  3  | Python Guide | 2       | Learn how...
```

Key concepts:
- **Table:** a collection of related data (like a class from Chapter 10)
- **Row:** a single record (one user, one post)
- **Column:** a field (name, email, title)
- **Primary key:** unique identifier (`id`)
- **Foreign key:** reference to another table (`user_id` points to `users.id`)

---

## SQL Fundamentals

**SQL** (Structured Query Language) is the standard language for interacting with relational databases:

```
-- Create a table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert data
INSERT INTO users (name, email)
VALUES ('Josh', 'josh@example.com');

-- Read data
SELECT * FROM users;
SELECT name, email FROM users
  WHERE id = 1;

-- Update data
UPDATE users SET name = 'Joshua'
  WHERE id = 1;

-- Delete data
DELETE FROM users WHERE id = 3;
```

```
SQL CORE OPERATIONS (CRUD)

  CREATE:  INSERT INTO table VALUES (...)
  READ:    SELECT columns FROM table WHERE ...
  UPDATE:  UPDATE table SET ... WHERE ...
  DELETE:  DELETE FROM table WHERE ...
```

### Filtering, Sorting, and Joining

```
-- Filter with WHERE
SELECT * FROM posts WHERE user_id = 1;

-- Sort with ORDER BY
SELECT * FROM users ORDER BY created_at DESC;

-- Limit results
SELECT * FROM posts LIMIT 10 OFFSET 20;

-- Join tables (the relational power)
SELECT posts.title, users.name
FROM posts
JOIN users ON posts.user_id = users.id;
```

**Joins** are what make relational databases powerful -- they connect related data across tables.

---

## Setting Up PostgreSQL

**PostgreSQL** (Postgres) is the most popular open-source relational database:

```
# macOS
$ brew install postgresql@16
$ brew services start postgresql@16

# Create a database
$ createdb myapp
```

Or use a cloud-hosted database like **Neon**, **Supabase**, or **Railway** for zero setup.

---

## Prisma ORM

An **ORM** (Object-Relational Mapping) lets you interact with databases using JavaScript instead of raw SQL. **Prisma** is the most popular Node.js ORM:

```
$ npm install prisma @prisma/client
$ npx prisma init
```

Define your schema in `prisma/schema.prisma`:

```
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  posts     Post[]
  createdAt DateTime @default(now())
}

model Post {
  id      Int    @id @default(autoincrement())
  title   String
  content String
  author  User   @relation(fields: [authorId],
                           references: [id])
  authorId Int
}
```

Use it in your Express routes:

```
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Get all users with their posts
app.get("/api/users", async (req, res) => {
  const users = await prisma.user.findMany({
    include: { posts: true }
  });
  res.json(users);
});

// Create a user
app.post("/api/users", async (req, res) => {
  const user = await prisma.user.create({
    data: {
      name: req.body.name,
      email: req.body.email
    }
  });
  res.status(201).json(user);
});
```

---

## Database Design

### Relationships

```
RELATIONSHIP TYPES

  ONE-TO-MANY (most common):
    A user has many posts.
    A post belongs to one user.

  MANY-TO-MANY:
    A post has many tags.
    A tag has many posts.
    (Uses a junction table)

  ONE-TO-ONE:
    A user has one profile.
    A profile belongs to one user.
```

### Normalization (briefly)

**Normalization** means organizing data to reduce duplication:

```
BAD (duplicated data):
  orders table:
  id | product | price | customer_name
  1  | Laptop  | 999   | Josh
  2  | Mouse   | 29    | Josh  <- duplicated

GOOD (normalized):
  orders table:
  id | product_id | customer_id
  1  | 101        | 1
  2  | 102        | 1

  products table:    customers table:
  id  | name  | $    id | name
  101 | Laptop| 999  1  | Josh
  102 | Mouse | 29
```

---

## Migrations

**Migrations** are version-controlled changes to your database schema:

```
$ npx prisma migrate dev --name add-users
```

This creates a migration file and applies the schema change. Migrations let you evolve your database safely, track changes in Git, and apply the same changes across development, staging, and production.

---

## Key Takeaways

- **Databases store data permanently with querying capabilities.** Use them instead of files for any real application.

- **SQL is the language of relational databases.** Master CRUD operations (INSERT, SELECT, UPDATE, DELETE) and JOINs.

- **PostgreSQL is the industry standard.** Use it locally with Homebrew or hosted with Neon/Supabase/Railway.

- **ORMs like Prisma let you use JavaScript instead of raw SQL.** Define your schema, generate migrations, and query with a clean API.

- **Design your database schema before coding.** Think about tables, relationships, and normalization. A well-designed schema prevents pain later.

- **Migrations version-control your schema.** Use `prisma migrate` to evolve your database safely.

---

*Next up: Chapter 18 adds the final piece -- authentication and security. You will let users create accounts, log in, and protect their data.*

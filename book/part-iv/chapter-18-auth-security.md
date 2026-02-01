# Chapter 18: Authentication and Security Basics

---

> "Security is not a product, but a process." -- Bruce Schneier

---

## Key Topics

- **Authentication vs. authorization** -- who you are vs. what you can do
- **Password hashing** -- why you never store plain passwords
- **Sessions vs. JWTs** -- two approaches to keeping users logged in
- **OAuth** -- "Sign in with Google/GitHub"
- **Common vulnerabilities** -- XSS, CSRF, SQL injection
- **HTTPS and secrets management** -- protecting data in transit and at rest
- **Auth libraries** -- using Auth.js and Clerk instead of rolling your own

---

## Why This Chapter Matters

Almost every web application needs users to create accounts and log in. Authentication seems simple -- check a username and password -- but it is one of the most security-critical parts of your application. A single mistake can expose user data, enable account takeovers, or compromise your entire system.

This chapter teaches you enough security to build safe applications and enough awareness to know when to use battle-tested libraries instead of writing your own.

---

## Authentication vs. Authorization

```
AUTH CONCEPTS

  AUTHENTICATION (AuthN):
    "Who are you?"
    Verifying identity (login)

  AUTHORIZATION (AuthZ):
    "What can you do?"
    Checking permissions (admin vs. user)
```

---

## Password Hashing

**Never store passwords as plain text.** Use a one-way **hash function** that converts a password into an unreadable string:

```
PASSWORD HASHING

  User enters:     "mypassword123"
       |
       v  bcrypt hash
  Stored in DB:    "$2b$10$K4Gx..."
       |
  Cannot be reversed back to password

  Login check:
  bcrypt.compare("mypassword123", hash)
  -> true  (match!)
```

```
// Node.js with bcrypt
import bcrypt from "bcrypt";

// When user registers
const hash = await bcrypt.hash(password, 10);
// Store hash in database

// When user logs in
const valid = await bcrypt.compare(
  password, storedHash
);
```

---

## Sessions vs. JWTs

After login, you need to remember that the user is authenticated:

```
TWO APPROACHES

  SESSIONS:
  - Server stores session data
  - Sends session ID as cookie
  - Server looks up session on each request
  - Pro: easy to revoke
  - Con: requires server-side storage

  JWTs (JSON Web Tokens):
  - Server creates a signed token
  - Client stores it (cookie or header)
  - Server verifies signature on each request
  - Pro: no server storage needed
  - Con: harder to revoke
```

For most applications, either approach works. Sessions are simpler; JWTs scale better for distributed systems.

---

## OAuth: "Sign In With..."

**OAuth** lets users log in using existing accounts (Google, GitHub, etc.) instead of creating a new password:

```
OAUTH FLOW

  1. User clicks "Sign in with Google"
  2. Redirect to Google's login page
  3. User authenticates with Google
  4. Google redirects back with a code
  5. Your server exchanges code for user info
  6. Create or find user in your database
  7. Create session/JWT for the user
```

OAuth is complex to implement from scratch. Use libraries (see below).

---

## Common Vulnerabilities

### XSS (Cross-Site Scripting)

An attacker injects malicious JavaScript into your page:

```
// BAD: inserting user input as HTML
element.innerHTML = userInput;
// If userInput = "<script>steal()</script>"
// -> Malicious code runs!

// GOOD: use textContent
element.textContent = userInput;
// Renders as plain text, not HTML

// React protects automatically:
// JSX escapes values by default
<p>{userInput}</p>  // Safe
```

### SQL Injection

An attacker inserts SQL into your queries:

```
-- BAD: string concatenation
"SELECT * FROM users WHERE id = " + userId
-- If userId = "1; DROP TABLE users;"
-- -> Database destroyed!

-- GOOD: parameterized queries
"SELECT * FROM users WHERE id = $1", [userId]
-- Prisma handles this automatically
```

### CSRF (Cross-Site Request Forgery)

A malicious site tricks the user's browser into making requests to your server using the user's authenticated session.

```
CSRF PREVENTION

  1. SameSite cookies (modern, easiest):
     Set SameSite=Strict or SameSite=Lax on
     your session cookies. The browser will not
     send the cookie on cross-site requests.

     res.cookie("session", token, {
       httpOnly: true,
       sameSite: "strict",
       secure: true,
     });

  2. CSRF tokens (traditional):
     Generate a random token per session. Include
     it in forms as a hidden field. Verify it on
     the server before processing the request.

  Most modern frameworks handle this automatically.
  Auth.js and Clerk include CSRF protection.
```

---

## Auth Libraries: Do Not Roll Your Own

For production applications, use established libraries:

```
AUTH SOLUTIONS

  Auth.js (NextAuth):
    Open-source, works with Next.js/Express.
    Supports OAuth, email, credentials.

  Clerk:
    Hosted auth service. Drop-in UI components.
    Handles everything: login, signup, MFA.

  Firebase Auth:
    Google's auth service. Free tier generous.

  Supabase Auth:
    Open-source, built into Supabase.

  Rule: Never write your own auth for a
  production app. Use a tested library.
```

---

## HTTPS and Secrets

- **Always use HTTPS** in production. It encrypts data in transit. Deployment platforms (Chapter 20) provide this automatically.
- **Never commit secrets to Git.** Use `.env` files and add them to `.gitignore` (Chapter 19).
- **Rotate API keys** if they are ever exposed.
- **Use environment variables** for all configuration (Chapter 4, Chapter 16).

---

## Key Takeaways

- **Authentication verifies identity; authorization checks permissions.** Every protected route needs both.

- **Never store plain passwords.** Use bcrypt to hash passwords before storing them in your database.

- **Sessions and JWTs keep users logged in.** Sessions store state on the server; JWTs encode it in a signed token. Both work; choose based on your architecture.

- **OAuth enables "Sign in with Google/GitHub."** It is complex but standard. Use a library, never implement from scratch.

- **Protect against XSS, SQL injection, and CSRF.** Use `textContent` over `innerHTML`, parameterized queries (Prisma does this), and CSRF tokens.

- **Use established auth libraries.** Auth.js, Clerk, or Firebase Auth are battle-tested. Rolling your own authentication is one of the most common sources of security breaches.

---

*This concludes Part IV. You now know HTML/CSS, browser JavaScript, React, UX design, backend development, databases, and authentication. The Milestone Project that follows brings it all together into a full-stack web application. After that, Part V covers the professional practices that turn you from a coder into a software developer.*

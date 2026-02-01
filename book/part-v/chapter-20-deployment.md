# Chapter 20: Deploying Your Application -- Going Live

---

> "It is not done until it is deployed." -- Every engineering manager

---

## Key Topics

- **What deployment means** -- from localhost to the internet
- **Deployment platforms** -- Vercel, Netlify, Railway, Fly.io
- **Static site deployment** -- the simplest path
- **Full-stack deployment** -- frontend + backend + database
- **Domains and DNS** -- getting a real URL
- **Environment variables in production** -- secrets management
- **CI/CD concepts** -- automated deployment pipelines
- **Monitoring basics** -- knowing when things break

---

## Why This Chapter Matters

Your application works on your computer. That is great for development, but useless for users. **Deployment** is the process of putting your application on a server that anyone on the internet can access.

Deployment used to be difficult -- configuring servers, managing infrastructure, handling scaling. Modern platforms have made it dramatically easier. You can deploy a full-stack application in minutes, often for free.

---

## The Deployment Landscape

```
DEPLOYMENT PLATFORMS

  STATIC SITES (frontend only):
  Vercel         Best for React/Next.js
  Netlify        Great for static + forms
  GitHub Pages   Free for public repos

  FULL-STACK (frontend + backend):
  Vercel         Serverless functions
  Railway        Easy full-stack hosting
  Fly.io         Docker-based, global
  Render         Simple full-stack

  DATABASES:
  Neon           Serverless PostgreSQL
  Supabase       Postgres + auth + storage
  PlanetScale    MySQL, branching model
  Railway        Hosted Postgres/Redis
```

---

## Deploying a React Frontend to Vercel

The simplest deployment path:

```
# Push your code to GitHub first (Ch 19)
$ git add . && git commit -m "Ready to deploy"
$ git push origin main

# Then:
# 1. Go to vercel.com
# 2. Sign in with GitHub
# 3. Import your repository
# 4. Vercel detects React/Vite automatically
# 5. Click Deploy
# 6. Your site is live in ~60 seconds
```

Every time you push to `main`, Vercel automatically rebuilds and deploys. This is **continuous deployment**.

---

## Full-Stack Deployment

For a full-stack app (React + Express + PostgreSQL):

```
FULL-STACK DEPLOYMENT ARCHITECTURE

  Vercel (frontend)
    |
    | HTTPS requests
    v
  Railway (backend + database)
    Express API + PostgreSQL

  OR:

  Railway (everything)
    React build + Express + PostgreSQL
```

### Deploying the Backend to Railway

```
# 1. Push code to GitHub
# 2. Go to railway.app
# 3. New Project > Deploy from GitHub
# 4. Add a PostgreSQL database
# 5. Set environment variables
# 6. Deploy
```

Railway gives you a URL like `my-app.up.railway.app` and automatically deploys on every push.

---

## Domains and DNS

To use a custom domain (like `myapp.com`):

1. **Buy a domain** from Namecheap, Google Domains, or Cloudflare
2. **Point DNS** to your deployment platform
3. **Configure the platform** to accept the domain
4. **SSL/TLS** (HTTPS) is usually automatic

```
DNS -- HOW CUSTOM DOMAINS WORK

  User types: myapp.com
       |
       v  DNS lookup (Chapter 3)
  Returns: 76.76.21.21 (Vercel's IP)
       |
       v
  Vercel serves your site
```

---

## Environment Variables in Production

Your `.env` file stays local. In production, set environment variables through the platform's dashboard:

```
PRODUCTION SECRETS

  Platform dashboard:
  DATABASE_URL = postgres://...
  CLAUDE_API_KEY = sk-ant-...
  SESSION_SECRET = random-long-string

  Never:
  - Commit .env to Git
  - Hardcode secrets in code
  - Share secrets in chat/email
```

---

## CI/CD: Automated Pipelines

**CI/CD** (Continuous Integration / Continuous Deployment) automates testing and deployment:

```
CI/CD PIPELINE

  Push code to GitHub
       |
       v
  CI runs tests automatically
       |
       v  (if tests pass)
  CD deploys to production
       |
       v
  Live! Users see the update

  If tests fail -> deployment is blocked
```

Vercel and Railway do CD automatically. For CI (running tests), use GitHub Actions.

---

## Monitoring

Once deployed, you need to know when things break:

- **Error tracking:** Sentry catches and reports errors in production
- **Uptime monitoring:** Services like BetterStack ping your site and alert you if it goes down
- **Logs:** All platforms provide log access for debugging production issues

---

## Key Takeaways

- **Modern deployment is simple.** Push to GitHub, connect to a platform, and your app is live. Vercel for frontends, Railway for full-stack.

- **Every push can auto-deploy.** Continuous deployment means your latest code is always live. Branch protection and tests prevent broken deploys.

- **Environment variables manage production secrets.** Set them in the platform dashboard, never in code or Git.

- **Custom domains need DNS configuration.** Point your domain to the platform, and HTTPS is usually automatic.

- **Monitor your production app.** Use error tracking (Sentry) and uptime monitoring to catch problems before users report them.

---

*Next up: Chapter 21 teaches testing -- writing code that verifies your code works correctly. Testing is the safety net that gives you confidence to deploy frequently and refactor fearlessly.*

# Chapter 19: Version Control with Git

---

> "Git gets easier once you understand branches are homeomorphic endofunctors mapping submanifolds of a Hilbert space." -- (a joke that illustrates why Git needs better explanations)

---

## Key Topics

- **What version control is** -- and why you need it
- **The Git mental model** -- snapshots, not differences
- **Core commands** -- init, add, commit, log, diff, status
- **Branching and merging** -- parallel development
- **Resolving conflicts** -- when branches disagree
- **GitHub** -- push, pull, pull requests, code review
- **.gitignore** -- keeping secrets and junk out of your repository
- **Using AI with Git** -- commit messages and diff understanding

---

## Why This Chapter Matters

Imagine writing a 10,000-word essay with no undo button. Every change is permanent. If you make a mistake, you cannot go back. If you want to try a different approach, you have to make a copy of the entire file. If two people are editing simultaneously, someone's changes get overwritten.

**Git** solves all of these problems for code. It tracks every change you make, lets you undo anything, creates parallel versions (branches) for experimenting, and enables multiple people to work on the same codebase without stepping on each other.

Git is non-negotiable for professional development. Every company uses it. Every open-source project uses it. Every deployment pipeline (Chapter 20) depends on it.

---

## The Git Mental Model

Git takes **snapshots** of your entire project at each commit:

```
GIT TIMELINE

  commit 1     commit 2     commit 3
  (initial)    (add login)  (fix bug)
  ─────────────┼────────────┼─────────
  snapshot A   snapshot B   snapshot C

  Each commit is a complete snapshot of
  every file in your project at that moment.
  You can jump back to any snapshot.
```

---

## Core Workflow

```
THE GIT WORKFLOW

  1. EDIT files in your project
  2. STAGE changes you want to save
     $ git add filename.js
  3. COMMIT staged changes with a message
     $ git commit -m "Add login form"
  4. Repeat

  Working      Staging       Repository
  Directory    Area          (History)
  ──────────   ──────────    ──────────
  Edit files -> git add ->   git commit
```

### Essential Commands

```
# Initialize a new Git repository
$ git init

# Check status (what has changed?)
$ git status

# Stage specific files
$ git add index.js style.css

# Commit with a message
$ git commit -m "Add user registration"

# View commit history
$ git log --oneline

# See what changed (unstaged)
$ git diff

# See what is staged
$ git diff --staged
```

### Writing Good Commit Messages

```
COMMIT MESSAGE CONVENTIONS

  Good:
  "Add email validation to signup form"
  "Fix pagination bug on search results"
  "Refactor auth middleware for clarity"

  Bad:
  "fixed stuff"
  "update"
  "WIP"
  "asdfasdf"

  Format:
  - Start with a verb (Add, Fix, Update...)
  - Be specific about WHAT changed
  - Keep under 72 characters
  - Explain WHY if not obvious
```

---

## Branching

**Branches** let you work on features in isolation:

```
BRANCHING

  main:    A---B---C---F
                \     /
  feature:       D---E

  1. Create branch from main
  2. Work on feature in isolation
  3. Merge back when done
```

```
# Create and switch to a new branch
$ git checkout -b add-search

# Work on your feature, commit...
$ git add .
$ git commit -m "Add search bar component"

# Switch back to main
$ git checkout main

# Merge the feature branch
$ git merge add-search

# Delete the branch (optional)
$ git branch -d add-search
```

---

## GitHub: Remote Collaboration

**GitHub** hosts your Git repositories online and adds collaboration features:

```
# Connect local repo to GitHub
$ git remote add origin
  https://github.com/you/project.git

# Push your code
$ git push -u origin main

# Pull changes from others
$ git pull origin main
```

### Pull Requests

A **pull request** (PR) is a proposal to merge your branch into main. It enables **code review** -- other developers read your changes and provide feedback before they are merged.

```
PULL REQUEST WORKFLOW

  1. Create a branch and make changes
  2. Push the branch to GitHub
  3. Open a pull request on GitHub
  4. Reviewers comment and suggest changes
  5. You address feedback
  6. PR is approved and merged
  7. Delete the branch
```

---

## .gitignore

The `.gitignore` file tells Git which files to ignore:

```
# .gitignore
node_modules/     # Dependencies (huge)
.env              # Secrets!
.env.local        # Local secrets
dist/             # Build output
*.log             # Log files
.DS_Store         # macOS junk
```

> **Critical: always add `.env` to `.gitignore`.** If you accidentally commit secrets to Git, they are in the history forever (even if you delete the file later). This is why Chapter 18 emphasized never committing secrets.

---

## Resolving Merge Conflicts

When two branches change the same line, Git cannot auto-merge:

```
MERGE CONFLICT

  <<<<<<< HEAD
  const color = "blue";
  =======
  const color = "red";
  >>>>>>> feature-branch

  YOUR job: decide which version to keep
  (or combine them), then remove the markers.
```

Conflicts are normal, not errors. Read both versions, decide what the code should be, remove the conflict markers, and commit.

---

## Key Takeaways

- **Git tracks every change to your code.** You can undo anything, see what changed, and understand why it changed.

- **The workflow is: edit, stage, commit.** Use `git add` to stage and `git commit` to save snapshots.

- **Branches enable parallel work.** Create a branch for each feature, merge when done. This keeps `main` stable.

- **GitHub enables collaboration.** Push code, open pull requests, and review each other's work.

- **Always use .gitignore.** Keep `node_modules`, `.env`, and build artifacts out of your repository.

- **Write meaningful commit messages.** Future you (and your teammates) will thank you.

---

*Next up: Chapter 20 takes your application from localhost to the internet. Deployment makes your software accessible to anyone in the world.*

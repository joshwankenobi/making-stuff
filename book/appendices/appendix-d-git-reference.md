# Appendix D: Git Workflow Reference

---

A visual reference for Git workflows covered in Chapter 19.

---

## The Git Mental Model

```
YOUR FILES              STAGING AREA          LOCAL REPO           REMOTE
(working dir)           (index)               (.git)               (GitHub)

  Edit files
      |
      |--- git add --->
                            |
                            |--- git commit --->
                                                    |
                                                    |--- git push --->
                                                    |
                            <--- git pull/fetch ---------------------------
```

---

## Daily Workflow

```bash
# 1. Start your day -- get latest changes
git pull

# 2. Create a branch for your work
git checkout -b feature/add-search

# 3. Work -- edit files, test, iterate

# 4. Check what changed
git status
git diff

# 5. Stage and commit
git add src/search.js src/search.test.js
git commit -m "Add search functionality to product catalog"

# 6. Push your branch
git push -u origin feature/add-search

# 7. Create a pull request on GitHub
# (done in browser or with gh CLI)

# 8. After PR is merged, clean up
git checkout main
git pull
git branch -d feature/add-search
```

---

## Branching Strategy

```
main (production-ready code)
  |
  |--- feature/add-search (your feature)
  |     |
  |     |--- commit: "Add search component"
  |     |--- commit: "Add search API endpoint"
  |     |--- commit: "Add search tests"
  |     |
  |     |--- (merge back to main via PR)
  |
  |--- fix/login-bug (bug fix)
        |
        |--- commit: "Fix null check in login handler"
        |
        |--- (merge back to main via PR)
```

---

## Commit Message Format

```
TYPE: Short description (50 chars or less)

Longer explanation if needed. Wrap at 72 characters.
Explain what changed and why, not how.

TYPES:
  feat:     New feature
  fix:      Bug fix
  refactor: Code change that neither fixes nor adds
  docs:     Documentation only
  test:     Adding or updating tests
  chore:    Maintenance (dependencies, config, etc.)

EXAMPLES:
  feat: Add product search with filtering
  fix: Prevent crash when user has no orders
  refactor: Extract validation into shared utility
  docs: Add API endpoint documentation
  test: Add integration tests for checkout flow
```

---

## Common Situations

### Undo Last Commit (Keep Changes)

```bash
git reset --soft HEAD~1
# Changes are now staged but uncommitted
```

### Discard All Uncommitted Changes

```bash
git checkout -- .
# Or for untracked files too:
git clean -fd
```

### Fix a Merge Conflict

```bash
# 1. Git marks conflicts in files:
<<<<<<< HEAD
your changes
=======
their changes
>>>>>>> feature-branch

# 2. Edit the file to resolve -- keep what you want,
#    remove the markers

# 3. Stage the resolved file
git add resolved-file.js

# 4. Complete the merge
git commit
```

### Stash Changes Temporarily

```bash
# Save current work without committing
git stash

# Do something else (switch branches, pull, etc.)
git checkout other-branch

# Come back and restore
git checkout original-branch
git stash pop
```

### See Who Changed a Line

```bash
git blame file.js
# Shows commit hash, author, and date for each line
```

---

## .gitignore

```
# Dependencies
node_modules/

# Environment variables
.env
.env.local

# Build output
dist/
build/

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/settings.json
.idea/

# Logs
*.log

# Uploads
uploads/
```

---

## GitHub CLI (gh)

```bash
# Install
brew install gh      # macOS
# Or: https://cli.github.com

# Authenticate
gh auth login

# Pull Requests
gh pr create --title "Add search" --body "Description"
gh pr list
gh pr view 42
gh pr merge 42

# Issues
gh issue create --title "Bug: login fails"
gh issue list
gh issue close 15

# Repository
gh repo create my-project --public
gh repo clone owner/repo
```

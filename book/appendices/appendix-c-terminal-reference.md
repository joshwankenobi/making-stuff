# Appendix C: Terminal Command Reference

---

Common terminal commands used throughout this book. See Chapter 5 for full explanations.

---

## Navigation

```bash
pwd                    # Print working directory (where am I?)
ls                     # List files in current directory
ls -la                 # List all files (including hidden) with details
cd /path/to/dir        # Change directory
cd ..                  # Go up one directory
cd ~                   # Go to home directory
cd -                   # Go to previous directory
```

---

## Files and Directories

```bash
# Creating
mkdir my-project       # Create directory
mkdir -p a/b/c         # Create nested directories
touch file.txt         # Create empty file

# Copying and Moving
cp file.txt backup.txt         # Copy file
cp -r src/ backup/             # Copy directory
mv file.txt new-name.txt      # Rename/move file
mv file.txt /other/dir/       # Move file to directory

# Deleting
rm file.txt                    # Delete file
rm -r directory/               # Delete directory and contents
rm -rf directory/              # Force delete (use carefully)

# Reading
cat file.txt           # Print file contents
head -n 20 file.txt    # First 20 lines
tail -n 20 file.txt    # Last 20 lines
less file.txt          # Scroll through file (q to quit)
wc -l file.txt         # Count lines
```

---

## Searching

```bash
# Find files
find . -name "*.js"              # Find all .js files
find . -name "*.test.js"         # Find all test files
find . -type d -name node_modules  # Find directories

# Search file contents
grep "searchTerm" file.txt       # Search in file
grep -r "searchTerm" ./src       # Search recursively in directory
grep -rn "TODO" ./src            # Include line numbers
grep -ri "error" ./src           # Case insensitive
```

---

## Node.js and npm

```bash
# Running code
node script.js             # Run a JavaScript file
node                       # Start Node REPL (interactive)

# npm (package management)
npm init -y                # Initialize project
npm install express        # Install dependency
npm install -D vitest      # Install dev dependency
npm install                # Install from package.json
npm uninstall express      # Remove dependency
npm run dev                # Run script from package.json
npm run build              # Build project
npm run test               # Run tests
npx prisma migrate dev     # Run with npx (no global install)
```

---

## Git

```bash
# Setup
git init                           # Initialize repository
git clone <url>                    # Clone remote repository

# Daily workflow
git status                         # See what changed
git add file.js                    # Stage specific file
git add .                          # Stage all changes
git commit -m "message"            # Commit staged changes
git push                           # Push to remote
git pull                           # Pull from remote

# Branches
git branch                         # List branches
git branch feature-name            # Create branch
git checkout feature-name          # Switch branch
git checkout -b feature-name       # Create and switch
git merge feature-name             # Merge branch into current
git branch -d feature-name         # Delete branch

# History
git log --oneline                  # Compact commit history
git log --oneline -10              # Last 10 commits
git diff                           # Unstaged changes
git diff --staged                  # Staged changes

# Undo
git checkout -- file.js            # Discard unstaged changes
git reset HEAD file.js             # Unstage file
git stash                          # Temporarily save changes
git stash pop                      # Restore stashed changes
```

---

## Process Management

```bash
# Running processes
Ctrl+C                     # Stop current process
Ctrl+Z                     # Suspend current process
bg                         # Resume in background
fg                         # Bring to foreground

# Ports
lsof -i :3000              # What is using port 3000?
kill -9 <PID>              # Force kill process by PID
```

---

## Environment Variables

```bash
# Set for current session
export API_KEY="sk-abc123"

# Set for one command
API_KEY="sk-abc123" node server.js

# View
echo $API_KEY
env                        # List all environment variables
```

---

## Useful Shortcuts

```bash
Tab          # Autocomplete file/directory names
Up arrow     # Previous command
Ctrl+R       # Search command history
Ctrl+L       # Clear screen
Ctrl+A       # Move cursor to start of line
Ctrl+E       # Move cursor to end of line
!!           # Repeat last command
```

---

## Pipes and Redirection

```bash
# Pipes (send output of one command to another)
cat file.txt | grep "error"        # Search within file output
ls | wc -l                         # Count files
history | grep "git"               # Search command history

# Redirection
echo "hello" > file.txt            # Write to file (overwrite)
echo "world" >> file.txt           # Append to file
command 2> errors.log              # Redirect errors to file
command > output.log 2>&1          # Redirect all output
```

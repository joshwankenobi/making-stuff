# Appendix A: Environment Setup Reference

---

This appendix provides step-by-step setup instructions for macOS, Windows, and Linux. Refer back to Chapter 4 for context on why each tool is needed.

---

## macOS Setup

### 1. Terminal

macOS includes Terminal.app. Open it from Applications > Utilities > Terminal.

Recommended upgrade: **iTerm2** (iterm2.com) -- better tabs, search, and customization.

### 2. Homebrew (Package Manager)

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

After installation, follow the instructions to add Homebrew to your PATH.

### 3. Node.js

```bash
# Install nvm (Node Version Manager)
# Check https://github.com/nvm-sh/nvm for the latest version number
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Restart terminal, then:
nvm install --lts
nvm use --lts
node --version   # Should show v20.x or v22.x
npm --version    # Should show 10.x
```

### 4. Git

```bash
# Git comes with Xcode Command Line Tools
xcode-select --install

# Or install via Homebrew
brew install git

git --version
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### 5. VS Code

Download from code.visualstudio.com. Drag to Applications folder.

Install the `code` command: Open VS Code, press Cmd+Shift+P, type "Shell Command: Install 'code' command in PATH."

### 6. PostgreSQL

```bash
brew install postgresql@16
brew services start postgresql@16
```

### 7. Recommended VS Code Extensions

- ESLint
- Prettier
- GitLens
- Thunder Client (API testing)
- Prisma

---

## Windows Setup

### 1. Windows Terminal

Install from the Microsoft Store. This replaces the default Command Prompt with a modern terminal.

### 2. WSL2 (Windows Subsystem for Linux)

```powershell
# In PowerShell (as Administrator)
wsl --install
```

Restart your computer. Ubuntu will install by default. Set up your Linux username and password.

**All development commands should be run inside WSL2, not in PowerShell.**

### 3. Node.js (inside WSL2)

```bash
# Inside WSL2 terminal
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Restart terminal, then:
nvm install --lts
nvm use --lts
node --version
```

### 4. Git (inside WSL2)

```bash
sudo apt update
sudo apt install git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### 5. VS Code

Download from code.visualstudio.com. Install the **WSL extension** so VS Code connects to your WSL2 environment.

Open projects with: `code .` from inside WSL2.

### 6. PostgreSQL (inside WSL2)

```bash
sudo apt install postgresql postgresql-contrib
sudo service postgresql start
sudo -u postgres createuser --superuser $USER
```

---

## Linux Setup (Ubuntu/Debian)

### 1. Update System

```bash
sudo apt update && sudo apt upgrade -y
```

### 2. Node.js

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install --lts
```

### 3. Git

```bash
sudo apt install git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### 4. VS Code

```bash
sudo snap install code --classic
```

### 5. PostgreSQL

```bash
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

---

## Verifying Your Setup

Run these commands to verify everything is installed:

```bash
node --version      # v20.x or v22.x
npm --version       # 10.x
git --version       # 2.x
code --version      # 1.x
psql --version      # 16.x
```

If any command fails, revisit the installation steps for that tool.

---

## Environment Variables

Create a `.env` file in your project root for sensitive configuration:

```bash
# .env (NEVER commit this file)
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
ANTHROPIC_API_KEY="sk-ant-..."
OPENAI_API_KEY="sk-..."
PINECONE_API_KEY="..."
JWT_SECRET="a-long-random-string"
PORT=3000
```

Add `.env` to your `.gitignore` file:

```bash
echo ".env" >> .gitignore
```

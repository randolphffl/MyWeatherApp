# Git Commands Quick Reference

Essential Git commands for deploying your Weather Dashboard to GitHub.

## Initial Setup

### Initialize Git Repository
```bash
git init
```

### Configure Git (First Time Only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## First Commit

### Check Status
```bash
git status
```

### Add All Files
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Initial commit - Weather Dashboard ready for deployment"
```

---

## Connect to GitHub

### Add Remote Repository
```bash
# Replace YOUR_USERNAME and YOUR_REPO with your actual values
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### Verify Remote
```bash
git remote -v
```

### Push to GitHub
```bash
git branch -M main
git push -u origin main
```

---

## Making Updates

### Check What Changed
```bash
git status
```

### Add Specific Files
```bash
git add filename.js
```

### Add All Changes
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Description of your changes"
```

### Push to GitHub
```bash
git push
```

---

## Useful Commands

### View Commit History
```bash
git log
```

### View Commit History (Compact)
```bash
git log --oneline
```

### See What Changed in Files
```bash
git diff
```

### Undo Changes (Before Commit)
```bash
git checkout -- filename.js
```

### Undo Last Commit (Keep Changes)
```bash
git reset --soft HEAD~1
```

### View Current Branch
```bash
git branch
```

### Create New Branch
```bash
git checkout -b feature-branch-name
```

### Switch Branch
```bash
git checkout main
```

---

## Common Workflows

### Workflow 1: First Time Push
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Workflow 2: Regular Updates
```bash
git status
git add .
git commit -m "Update: description of changes"
git push
```

### Workflow 3: Fix Mistakes
```bash
# Undo changes to a file
git checkout -- filename.js

# Undo last commit but keep changes
git reset --soft HEAD~1

# Undo last commit and discard changes (CAREFUL!)
git reset --hard HEAD~1
```

---

## Troubleshooting

### Problem: "fatal: remote origin already exists"
```bash
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### Problem: "Updates were rejected"
```bash
# Pull changes first
git pull origin main --rebase

# Then push
git push origin main
```

### Problem: "Authentication failed"
```bash
# Use Personal Access Token instead of password
# Generate token at: https://github.com/settings/tokens
# Use token as password when prompted
```

### Problem: "Permission denied"
```bash
# Check remote URL
git remote -v

# Update to HTTPS if using SSH without keys
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

---

## Best Practices

### ✅ DO
- Commit often with descriptive messages
- Pull before you push
- Check `git status` frequently
- Use `.gitignore` to exclude unnecessary files
- Write meaningful commit messages

### ❌ DON'T
- Commit sensitive data (API keys, passwords)
- Use `git add .` without checking what's being added
- Force push to main branch
- Commit large binary files
- Use vague commit messages like "fix" or "update"

---

## Commit Message Examples

### Good Commit Messages
```bash
git commit -m "Add search functionality to weather dashboard"
git commit -m "Fix: Temperature display showing incorrect units"
git commit -m "Update: Improve mobile responsive design"
git commit -m "Docs: Add deployment instructions"
```

### Bad Commit Messages
```bash
git commit -m "fix"
git commit -m "update"
git commit -m "changes"
git commit -m "asdf"
```

---

## GitHub Desktop Alternative

If you prefer a GUI, consider using:
- **GitHub Desktop**: [desktop.github.com](https://desktop.github.com)
- **VS Code Git Integration**: Built into VS Code
- **GitKraken**: [gitkraken.com](https://gitkraken.com)

---

## Quick Reference Card

| Command | Description |
|---------|-------------|
| `git status` | Check what's changed |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Commit changes |
| `git push` | Push to GitHub |
| `git pull` | Pull from GitHub |
| `git log` | View history |
| `git diff` | See changes |
| `git branch` | List branches |

---

## Next Steps

1. ✅ Initialize Git: `git init`
2. ✅ Add files: `git add .`
3. ✅ Commit: `git commit -m "Initial commit"`
4. ✅ Create GitHub repo
5. ✅ Add remote: `git remote add origin <url>`
6. ✅ Push: `git push -u origin main`
7. ✅ Connect to Netlify
8. 🎉 Deploy!

---

**Need more help?** Check out [GitHub's Git Handbook](https://guides.github.com/introduction/git-handbook/)

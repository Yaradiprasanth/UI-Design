# GitHub Repository Setup Guide

Follow these steps to push your billing checkout project to GitHub:

## Step 1: Create a New GitHub Repository

1. Go to [github.com](https://github.com) and log in to your account
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**
4. Fill in the following details:
   - **Repository name**: `billing-checkout` (or your preferred name)
   - **Description**: `Pixel-perfect React UI for billing checkout page based on Figma design`
   - **Public/Private**: Choose based on your preference
   - **Initialize repository**: Keep it empty (don't add README, .gitignore, or license)
5. Click **"Create repository"**

## Step 2: Add Remote and Push Code

After creating the repository, GitHub will show you commands. Follow these steps:

```bash
# Navigate to your project directory
cd "d:\UI design\billing-checkout"

# Add the remote repository (replace USER and REPO with your GitHub username and repository name)
git remote add origin https://github.com/USER/billing-checkout.git

# Verify the remote was added
git remote -v

# Rename branch to main (optional, but recommended)
git branch -M main

# Push the code to GitHub
git push -u origin main
```

**Replace `USER` with your GitHub username.**

## Step 3: Verify Your Repository

1. Go to `https://github.com/YOUR_USERNAME/billing-checkout`
2. You should see your code files and commits
3. The README.md will be displayed on the repository page

## Alternative: Using GitHub CLI

If you have GitHub CLI installed:

```bash
cd "d:\UI design\billing-checkout"
gh repo create billing-checkout --source=. --remote=origin --push
```

## Step 4: Share Your Repository Link

Once pushed, your repository link will be:
```
https://github.com/YOUR_USERNAME/billing-checkout
```

## Troubleshooting

### Authentication Issues
If you get authentication errors, you may need to:
- Use a Personal Access Token instead of password (if using HTTPS)
- Set up SSH keys (if using SSH)
- Configure Git with your GitHub credentials

```bash
# Configure git globally
git config --global user.name "Your Name"
git config --global user.email "your.email@github.com"
```

### Already Have Remote?
If you get "fatal: remote origin already exists", remove it first:
```bash
git remote remove origin
git remote add origin https://github.com/USER/billing-checkout.git
```

## Quick Reference

| Command | Purpose |
|---------|---------|
| `git remote add origin <url>` | Connect to GitHub repository |
| `git push -u origin main` | Push code to GitHub (first time) |
| `git push` | Push code to GitHub (subsequent times) |
| `git pull` | Pull latest changes from GitHub |
| `git status` | Check current status |
| `git log` | View commit history |

---

**Your final repository link will be:** `https://github.com/YOUR_USERNAME/billing-checkout`

After completing these steps, share this link as your project submission!

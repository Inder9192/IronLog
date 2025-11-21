# Ironlog

A lightweight gym tracking app (frontend: React + Vite, backend: Express + MongoDB).

This repository contains the Ironlog app. The backend uses `amplify/backend` and expects an environment file at `amplify/backend/.env` (see `amplify/backend/.env.example`).

---

## Quick Start (local)

Prerequisites:
- Node.js (16+)
- npm or yarn
- MongoDB Atlas or local MongoDB instance
- (Optional) AWS Cognito credentials if you use Cognito for auth

Steps:
1. Clone the repo (or copy files to your machine).
2. Install dependencies:

```powershell
cd .\Ironlog
npm install
```

3. Create backend env file:

```powershell
cd .\amplify\backend
Copy-Item .env.example .env
# Edit .env to add your MONGO_URI and any other values
notepad .\.env
```

4. Run app (development):

```powershell
cd ..\..\Ironlog
npm run dev
```

- The front-end dev server runs with Vite (default port shown in terminal).
- The backend server is in `amplify/backend/server.js` (run it via `node amplify/backend/server.js` if you run backend separately).

---

## Environment variables

Sensitive files are ignored via `.gitignore`. Do NOT commit any `.env` files or secrets.
- `amplify/backend/.env` contains:
  - `MONGO_URI` (MongoDB connection string)
  - `PORT`
  - `NODE_ENV`
  - `COGNITO_REGION`
  - `COGNITO_USER_POOL_ID`
  - `COGNITO_CLIENT_ID`

We include `amplify/backend/.env.example` in the repo as a placeholder — your friend should copy that to `.env` and fill their own values.

---

## Connect this local folder to your GitHub account and push

Below are exact PowerShell commands you can run locally to connect the current folder to a GitHub repo and push your code. Replace placeholders with your repo URL or name.

Option A — You already created an empty repo on GitHub (HTTPS):

```powershell
# from project root (Ironlog)
cd .\Ironlog
# make sure repo is initialized locally
git init
git add .
git commit -m "Initial commit"
# set main as default branch name
git branch -M main
# add remote (replace URL below with your GitHub repo HTTPS URL)
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
# push to GitHub
git push -u origin main
```

Option B — Use SSH remote (if you have SSH keys added to GitHub):

```powershell
cd .\Ironlog
git init
git add .
git commit -m "Initial commit"
git branch -M main
# add remote using SSH
git remote add origin git@github.com:<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

Option C — Create and push the repo using GitHub CLI (`gh`) (recommended when `gh` is installed):

```powershell
cd .\Ironlog
git init
git add .
git commit -m "Initial commit"
# Create a new GitHub repo under your account (interactive or with flags)
gh repo create <YOUR_USERNAME>/<YOUR_REPO> --public --source=. --remote=origin --push
```

Notes:
- If a remote already exists and you want to replace it:
```powershell
git remote set-url origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
# or remove then add
git remote remove origin
git remote add origin <URL>
```

- If you had secrets accidentally committed earlier, DO NOT just push — rotate those secrets and remove them from history. Ask me and I can prepare steps to remove secrets from Git history.

---

## Security reminders
- Never commit `.env` files or private keys.
- If you accidentally pushed secrets, rotate credentials immediately.
- Use GitHub Secrets or a secrets manager for production deployments.

---

## Developer notes
- Frontend: `src/` (React, Vite)
- Backend: `amplify/backend` (Express server, controllers, routes)
- Example env: `amplify/backend/.env.example`

---

If you want I can:
- Create a top-level `.env.example` with the same keys.
- Prepare the exact `git` commands for you to run if you tell me whether you prefer HTTPS or SSH, and your intended repo URL or whether you want me to show `gh` commands.
- Help remove any secrets from git history if they've been committed. 

Tell me how you'd like to proceed (HTTPS, SSH, or use `gh`), and I’ll provide the exact ready-to-run commands.
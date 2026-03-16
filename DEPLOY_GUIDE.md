# 🚀 KGVGN — Deploy to GitHub Pages

## Complete Step-by-Step Guide

---

## Prerequisites

Install these on your computer first:

1. **Node.js** — Download from https://nodejs.org (LTS version)
2. **Git** — Download from https://git-scm.com
3. **GitHub Account** — Sign up at https://github.com

To verify installation, open Terminal (Mac) or Command Prompt (Windows):

```
node --version
git --version
```

Both should print a version number.

---

## Step 1 → Create a GitHub Repository

1. Go to **https://github.com** and log in
2. Click the **+** icon (top-right) → **New repository**
3. Repository name: **`kgvgn`**
4. Set it to **Public**
5. Do NOT check any boxes (no README, no .gitignore)
6. Click **Create repository**

> ⚠️ Remember your GitHub username — you'll need it in Step 3

---

## Step 2 → Set Up the Project on Your Computer

Open Terminal / Command Prompt and run these commands one by one:

```bash
# 1. Create a folder and go into it
mkdir kgvgn
cd kgvgn
```

Now copy ALL the project files I gave you into this `kgvgn` folder:

```
kgvgn/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    └── App.jsx
```

---

## Step 3 → Update Your GitHub Username

Open **`package.json`** in any text editor and change this line:

```
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/kgvgn"
```

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

**Example:** If your username is `rahul123`:
```
"homepage": "https://rahul123.github.io/kgvgn"
```

---

## Step 4 → Install Dependencies & Deploy

Run these commands in Terminal inside the `kgvgn` folder:

```bash
# 1. Install all packages
npm install

# 2. Initialize Git
git init
git add .
git commit -m "Initial commit - KGVGN cloud kitchen"

# 3. Connect to your GitHub repository
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/kgvgn.git
git branch -M main
git push -u origin main

# 4. Build and deploy to GitHub Pages!
npm run deploy
```

> Replace `YOUR_GITHUB_USERNAME` in the `git remote` command with your actual username.

---

## Step 5 → Enable GitHub Pages

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/kgvgn`
2. Click **Settings** tab (top bar)
3. Click **Pages** in the left sidebar
4. Under **Branch**, select **`gh-pages`** (not `main`)
5. Click **Save**

---

## Step 6 → Visit Your Live Website! 🎉

After 1–2 minutes, your site will be live at:

```
https://YOUR_GITHUB_USERNAME.github.io/kgvgn/
```

---

## Updating Your Website Later

Whenever you make changes to the code:

```bash
git add .
git commit -m "Updated menu items"
git push origin main
npm run deploy
```

Your site will update within a minute.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Blank white page | Make sure `base` in `vite.config.js` matches your repo name: `/kgvgn/` |
| 404 error | Wait 2–3 minutes. Check that GitHub Pages is set to `gh-pages` branch |
| Build fails | Run `npm install` again, then `npm run build` |
| Push rejected | Run `git pull origin main --rebase` then push again |

---

## Optional: Custom Domain

If you buy a domain (e.g., `kgvgn.in`):

1. Go to **Settings → Pages** on GitHub
2. Under **Custom domain**, type your domain
3. Add a **CNAME** record at your domain registrar pointing to `YOUR_USERNAME.github.io`
4. Check **Enforce HTTPS**

---

*Built with ❤️ for KGVGN Cloud Kitchen, Hyderabad*

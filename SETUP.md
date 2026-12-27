# Setup Guide

Follow these steps to run the website on your computer.

## 1. Install the tools

| Tool | Version | Check it with |
|---|---|---|
| [Node.js](https://nodejs.org) (includes npm) | 22 recommended, 20.9 or newer required | `node -v` |
| [Git](https://git-scm.com) | Any recent version | `git --version` |

[VS Code](https://code.visualstudio.com) is a good editor, but it is optional.

## 2. Download the project

The repository is private, so sign in to GitHub with an account that has access.

```bash
git clone https://github.com/Bhavnaaverma/enviro-energy.git
cd enviro-energy
git checkout feature/foundation-homepage
```

The website code is on this branch until it is merged into `main`.

## 3. Install the packages

```bash
npm install
```

## 4. Start the website

```bash
npm run dev
```

Open http://localhost:3000. The page updates when you save a file. Press `Ctrl + C` to stop.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site on your computer |
| `npm run build` | Makes the final website files in the `out` folder |
| `npm run typecheck` | Checks the code for type errors |
| `npm run images` | Remakes the web logos and photos from `brand`, `photos` and `scene` |

To view the final build, run `npm run build`, then `npx serve out`, and open the address it shows.

## Settings

There is one setting, and you do not need it for normal work.

| Setting | Value | Result |
|---|---|---|
| `NEXT_PUBLIC_SITE_ENV` | `staging`, or not set | Google is told **not** to list the site |
| `NEXT_PUBLIC_SITE_ENV` | `production` | Google can list the site |

To set it, copy `.env.example` to a new file named `.env.local` and change the value. Build again afterwards. Use `production` only for the live website.

Never upload `.env.local` or any password to GitHub. Git already ignores this file.

## Folders

```text
brand/            Original logo files
docs/             Website plan
photos/           Original photos (AI-generated for now)
scene/            Original 3D objects used in the hero
public/           Images used by the website
scripts/          Helper scripts for images and the build
src/app/          Pages, fonts and styles
src/components/   Reusable parts, such as the header and buttons
src/content/      Company details, projects and other text
src/lib/          Calculator logic
out/              Final website files (made by the build, not saved in Git)
```

## Save your work to GitHub

Use only the **Bhavnaaverma** account for this project. Run this once after downloading:

```bash
git config user.name "Bhavnaaverma"
git config user.email "148481509+Bhavnaaverma@users.noreply.github.com"
git remote set-url origin https://Bhavnaaverma@github.com/Bhavnaaverma/enviro-energy.git
```

For each change, work on a separate branch, not directly on `main`:

```bash
git checkout -b feature/your-change
git add .
git commit -m "Describe your change"
git push -u origin feature/your-change
```

## Going live

The site is **not ready to go live**. Before launch:

1. Build the remaining pages and remove the temporary page in `src/app/[...slug]/`.
2. Replace the AI-generated photos with real photos, and remove the "representative" labels.
3. Confirm that the hosting supports PHP (for the form) and `.htaccess` (for old-link redirects).
4. Get approval from Dinesh Sir or Kratin Gupta.
5. Set `NEXT_PUBLIC_SITE_ENV=production` and run `npm run build`.
6. Back up the current website, then upload everything **inside** `out` to the hosting.

## Common problems

| Problem | Fix |
|---|---|
| `node` or `npm` is not recognised | Install Node.js, then reopen the terminal |
| The folder has no website code | Run `git checkout feature/foundation-homepage` |
| Port 3000 is already in use | Run `npm run dev -- -p 3001` and open http://localhost:3001 |
| Packages are missing or show errors | Delete `node_modules`, then run `npm install` |
| GitHub says "Repository not found" or "Permission denied" | Sign in with an account that has access |
| A new setting has no effect | Stop the site and start it again, or build again |

# dhanyasri.sh — Personal Portfolio

Personal portfolio of **Dhanyasri Manne**, Senior Software Engineer I at John Deere, Pune.
Designed as an "ops console": a terminal-inspired, minimal, interactive experience that mirrors
day-to-day work in automation, full-stack development, AI/RAG, DevOps and infrastructure.

## Features

| Feature | What it does |
|---|---|
| Boot sequence | Short system-boot intro (skippable, shown once per visit) |
| Live hero | IST clock, greeting cycling through English / தமிழ் / తెలుగు / हिन्दी, typed role rotation, circular photo with animated rings |
| `/metrics` dashboard | Animated impact counters: 2,000+ incidents, −35% ops overhead, −40% manual validation, −25% MTTR… |
| `git log` career | Experience, promotion and education shown as a commit history |
| `kubectl get services` projects | Each project has a small interactive demo: a tool-search portal (Server Upgrade, Nutanix, Nasuni, ServiceNow…), a VM auto-scaler, and a mini AI chat that hallucinates with RAG off and cites sources with RAG on |
| Skill tracer | Click any skill to see where it was used |
| Interactive shell | Real terminal with `help`, `whoami`, `experience`, `projects`, `interests`… plus a hidden `sudo hire-dhanyasri` |
| ⌘K / Ctrl+K palette | Jump to any section or action |
| ⚡ 30-second view | A one-screen summary for recruiters |
| Off-duty processes | Dancing, sketching, podcasts, movies, books as animated "background processes" |
| Ticket-style contact with copy buttons beside email and phone | Opens the visitor's email app with a pre-filled message |
| Light / dark theme, mobile layout, reduced-motion support | |

No frameworks or build step: plain HTML, CSS and JavaScript.

## Files

```
index.html                       page structure and content
styles.css                       theme and layout
script.js                        interactions
assets/dhanyasri.jpg             profile photo
assets/Dhanyasri-Manne-Resume.pdf  downloadable resume
```

## Run locally

Open `index.html` in a browser. Or serve the folder:

```powershell
npx serve .
```

## Deploy to GitHub Pages (free)

1. Create a new **public** repository on GitHub. For the URL `https://dhanyasri-manne.github.io`,
   name it exactly `Dhanyasri-Manne.github.io`. Any other name, such as `portfolio`, gives
   `https://dhanyasri-manne.github.io/portfolio`.
2. Push these files from this folder:

   ```powershell
   git init
   git add .
   git commit -m "Launch portfolio"
   git branch -M main
   git remote add origin https://github.com/Dhanyasri-Manne/Dhanyasri-Manne.github.io.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages**. Under **Build and deployment**, set Source to
   **Deploy from a branch**, then choose branch `main` and folder `/ (root)`. Click **Save**.
4. After about a minute the site is live at the URL shown on that page.

### Share it

- **LinkedIn**: Profile → *Edit intro* → **Website** → paste the URL. Also add it under
  *Featured → Add a link* so a preview card appears.
- **GitHub**: put the URL in the repo's *About → Website* field, and in your profile README.
- **Resume**: add the link next to your GitHub and LinkedIn links.

### Optional: custom domain

Buy a domain (for example `dhanyasri.dev`), add it under **Settings → Pages → Custom domain**,
and point the domain's DNS at GitHub Pages as GitHub's docs describe.

### Other free hosts

Netlify or Vercel also work: drag this folder onto https://app.netlify.com/drop, or import the
GitHub repo. No build command is needed.

## Updating

Change the text in `index.html`. Terminal answers and skill-tracer entries are in `script.js`
(search for `cmds` and `stack`). Replace `assets/Dhanyasri-Manne-Resume.pdf` to update the resume.
Commit and push, and GitHub Pages redeploys on its own.

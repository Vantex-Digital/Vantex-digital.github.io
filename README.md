# Vantex Digital — 5-Page Flat Agency Website (Plug-and-Play Template Ready)

All **14 files** sit in **one single flat folder** (zero subfolders) for instant drag-and-drop GitHub Pages upload.

## Adding Full Standalone Demo Templates Later (Same Repo!)
Whenever you build a full standalone demo site (like `school-demo.html`, `business-demo.html`, `coaching-demo.html`, etc.):
1. Drop that `.html` file into this **same root folder**.
2. Open `config.js` and add/uncomment an entry in `projects` with `liveUrl: "business-demo.html"` (or any full URL).
3. It will automatically appear on `work.html` AND link directly inside the matching industry section on `index.html`!

## Upload to GitHub Pages
1. Unzip and drag ALL files inside `vantex_digital/` directly into your GitHub repo root → **Commit changes**.
2. Enable **Settings → Pages → Branch: `main` / `/ (root)` → Save**.
3. (Optional) Deploy `worker.js` on a free Cloudflare Worker and paste its URL into `leadApiUrl` in `config.js` so briefs auto-save into `leads.json`.

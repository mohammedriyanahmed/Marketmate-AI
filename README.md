# MarketMate AI — Smart Marketing Assistant for Small Businesses

A hackathon-ready, cross-platform React + Vite + Tailwind CSS + Framer Motion web application that helps small businesses generate target customer personas, promo codes, 5-day micro-campaigns, copy-ready social content, and performance analytics with a single Gemini 2.5 Flash call (and automatic offline fallback).

---

## Temporary Demo Login Details

Use these credentials on the login screen (or click **⚡ Auto-Fill Temp Login**):

- **Email:** `demo@marketmate.ai`
- **Password:** `Brew@2026`

---

## Run Locally (Windows / macOS / Linux)

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in any modern browser.

### Optional: Live Gemini AI Mode
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Add your API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
Without a key (or if offline/timed out after 6s), MarketMate AI automatically switches to its built-in **Brew & Crumb** demo fallback data.

---

## Deploy on GitHub Pages (Platform-Independent Web Access)

This repository includes `base: './'` in `vite.config.js` and a ready-to-run workflow at `.github/workflows/deploy.yml`:

1. Push this project to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial MarketMate AI release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. *(Optional)* To enable live Gemini AI in production, add `VITE_GEMINI_API_KEY` under **Settings → Secrets and variables → Actions**.
4. GitHub Actions will automatically build and publish your live URL at `https://<your-username>.github.io/<your-repo>/`.

You can also deploy the same repository directly on **Vercel**, **Netlify**, or **Cloudflare Pages** using build command `npm run build` and output directory `dist`.

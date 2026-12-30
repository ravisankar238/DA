# GATE DA Studio

Interactive web platform covering the complete official **GATE Data Science & Artificial Intelligence (DA)** syllabus (8 sections, 42 lessons), built with React, TypeScript, Vite, and KaTeX.

## Features
- **8 Official Sections (42 Lessons):** Probability & Statistics, Linear Algebra, Calculus & Optimization, Python/DSA/Algorithms, DBMS & Warehousing, Machine Learning, Artificial Intelligence, and General Aptitude.
- **7 Interactive Visual Labs:** Distribution & Bayes Explorer, 2D Matrix/Eigen/SVD Visualizer, Gradient Descent & Taylor Series Lab, Sorting Algorithm Stepper, Live In-Browser SQL Sandbox, ML Playground (OLS/Ridge, K-Means, PCA), and AI Search Grid (BFS, DFS, Greedy, A\*).
- **GATE Mock Exam Simulator:** MCQ, MSQ, and NAT questions with official marking scheme, negative marking on MCQs only, timer, question palette, and explanations.
- **Formula Cheat Sheet:** Searchable, print-ready KaTeX reference across all 8 sections.
- **Tips, Tricks & Trap Radar:** 47 exam-tested shortcuts, common negative-marking traps, memory aids, time-saving strategies, and the 180-minute 3-pass blueprint — filterable, bookmarkable, and print-ready.
- **Multi-Provider AI Tutor (BYOK):** Built-in chat tutor with live KaTeX math rendering supporting **Google Gemini**, **OpenRouter** (default `openrouter/free`, editable model ID), **DeepSeek (Official)**, **Groq**, **OpenAI**, **Anthropic Claude**, and any **OpenAI-compatible endpoint** (e.g., Ollama, LM Studio, Mistral, Together). API keys stay strictly inside your browser (`localStorage` or session-only) — never hardcoded, committed, or sent to any third-party backend.
- **Progress Persistence:** Completed lessons, bookmarks, saved tips, notes, quiz accuracy, streak, and theme stored locally in `localStorage`.

## Local Development

```powershell
npm install
npm run dev
```

## Production Build

```powershell
npm run build
npm run preview
```

## Deploying to GitHub Pages

This repo is pre-configured with:
- `vite.config.ts` (`base: './'`) for subpath-safe asset and KaTeX font loading.
- `public/.nojekyll` to bypass Jekyll processing.
- `.github/workflows/deploy.yml` to automatically build and deploy `dist/` on pushes to `main` or `master` (plus manual runs via `workflow_dispatch`).

### Setup Steps
1. Create a **new empty repository** on GitHub (do not initialize with README/gitignore).
2. Make sure `git` is initialized **inside this project folder** (not a parent folder like `Desktop`), then push:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: GATE DA Studio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Open the **Actions** tab to watch the deployment finish and view your live URL:
   `https://<your-username>.github.io/<your-repo>/`

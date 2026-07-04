# Cyber Security Revision Quiz — CSF3233 & CSF3404

A self-contained, offline-friendly mock exam / practice quiz built from the actual UMT past year papers:
- **CSF3233** (Semester I, 2024/2025) — 100 marks
- **CSF3404** (Semester I, 2022/2023) — 100 marks

**92 questions total, nothing skipped** — every MCQ and every structured/essay question from both papers is included.

## Features

- **Two modes**
  - **Practice Test** — answer one question at a time, see the correct answer + a simple explanation immediately.
  - **Exam Mock** — no feedback until you submit, just like the real thing. Free navigation + a question-jump grid.
- **Pick your sections** — do the full 200-mark mock, just one paper, or just Part A of one paper.
- **Auto-save & resume** — your progress (every answer, every essay draft, your position) saves automatically in your browser. Close the tab, come back days later, and pick up exactly where you left off.
- **Essay/structured questions** — shown with a text box to write your own answer, then reveal the model answer and self-mark yourself against the mark scheme.
- **Full results & review** — final score (auto-graded MCQs + your self-marked essays), a breakdown per paper/part, and a full review list of every question with your answer, the correct answer, and the explanation.
- **Retake wrong answers only** — quickly drill just the questions you got wrong.

Everything runs entirely in your browser — no server, no backend, no accounts, no data sent anywhere. Your progress is stored locally in that browser only (via `localStorage`).

## How to publish this on GitHub Pages (free hosting)

1. **Create a new GitHub repository** (e.g. `cyber-security-quiz`) — public or private both work for GitHub Pages on a personal account (private repos need GitHub Pages enabled in repo settings, available on free accounts too).
2. **Upload these 3 files** to the root of the repo:
   - `index.html`
   - `app.js`
   - `questions.js`
   - (this `README.md` is optional but nice to keep)
3. Go to **Settings → Pages** in your repository.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set **Branch** to `main` (or `master`) and folder to `/ (root)`, then **Save**.
6. Wait about a minute, then GitHub will show you a live URL like:
   `https://<your-username>.github.io/cyber-security-quiz/`
7. Open that link on your phone or laptop any time you want to revise — it'll work exactly the same as testing it locally, and your progress will save in whichever browser you use it in.

### Quick alternative (no GitHub Pages needed)
You can also just double-click `index.html` on your computer to open it directly in any browser — it works completely offline. GitHub Pages is only needed if you want a shareable link or want to use it from your phone without transferring files.

## Notes on scoring

- MCQ (single-answer) and "choose 2" questions are **auto-graded** against the official answer key from the papers.
- Structured/essay questions (Part B of CSF3233, Part C of CSF3404) **cannot be auto-graded** — you write your own answer, reveal the model answer, and enter how many marks out of the total you think you deserve. This is added into your final score.
- One question (CSF3233 Part A, Q18 — SSL enrollment) has a flagged discrepancy between the paper's official answer key and standard SSL/TLS theory. The app follows the official key but the explanation notes the correct underlying concept — check the app for details.

## Updating questions later

All question content lives in `questions.js` as a plain JavaScript array — open it in any text editor to fix a typo, add a question, or adjust an answer/explanation. No build step required; just save and refresh the page (or re-deploy if hosted on GitHub Pages).

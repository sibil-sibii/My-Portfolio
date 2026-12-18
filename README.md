# Sibil Sivadasan — Software Tester & Junior QA Engineer Portfolio

A modern, responsive personal portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons** to showcase manual testing, test automation, training, and project work.

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (dark navy/black default theme with dark/light toggle)
- **Animations:** Framer Motion (respects `prefers-reduced-motion`)
- **Icons:** Lucide React

---

## Project Structure

```text
├── public/
│   ├── certificates/       # Course & internship certificate files
│   ├── images/             # Profile photograph & placeholder SVG
│   ├── projects/           # Real project screenshots (optional; placeholders shown until added)
│   ├── resume/             # Resume PDF file
│   └── favicon.svg         # Custom QA shield favicon
├── src/
│   ├── components/         # Reusable UI sections & modals
│   ├── config/assets.ts    # Centralized asset file paths
│   ├── data/portfolioData.ts # All portfolio content & project entries
│   ├── hooks/              # Theme & static asset availability hooks
│   ├── types/              # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── vercel.json
└── package.json
```

---

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (usually `http://localhost:5173`).

3. **Create a production build:**
   ```bash
   npm run build
   ```

4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## Replacing Placeholders with Your Real Assets

All asset paths are managed cleanly through `public/` and `src/config/assets.ts`. Drop files with the expected names into `public/` (and restart `npm run dev` or rebuild for production)—**no component edits required**:

1. **Profile Photo:**
   - Place your headshot at `public/images/profile.jpg`
2. **Resume PDF:**
   - Place your resume at `public/resume/Sibil_Sivadasan_Resume.pdf`
3. **Certificates:**
   - Software Testing Course Certificate: `public/certificates/zoople-software-testing-course.pdf`
   - Internship Certificate (optional): `public/certificates/zoople-internship-certificate.pdf`
4. **Project Screenshots:**
   - `public/projects/obs-automobiles.png`
   - `public/projects/sauce-demo.png`
   - `public/projects/automation-practice.png`
   - `public/projects/orangehrm-playwright.png`
5. **Project GitHub Links:**
   - Add a `githubUrl` field to any project in `src/data/portfolioData.ts` once its repository is public.

---

## Contact Form Email Delivery

The contact form sends directly to **`sibilsivadas4@gmail.com`** via [FormSubmit](https://formsubmit.co/) (`https://formsubmit.co/ajax/sibilsivadas4@gmail.com`), with a `mailto:` fallback if network delivery fails.

> **First-Time Activation:** After the very first form submission on the live site, check `sibilsivadas4@gmail.com` (including Spam) for a one-time FormSubmit activation email and click the confirmation link.

To switch to **Formspree** instead:

1. Create a form on [Formspree](https://formspree.io/) and copy your endpoint URL (e.g., `https://formspree.io/f/yourFormId`).
2. Copy `.env.example` to `.env.local` for local testing:
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId
   ```
3. For production on Vercel, add `VITE_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables** and redeploy.

---

## Deploying to GitHub & Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Sibil Sivadasan QA Engineer Portfolio"
git branch -M main
git remote add origin https://github.com/sibil-sibii/<your-repo-name>.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com/) with your GitHub account.
2. Click **Add New → Project** and import your portfolio repository.
3. Vercel automatically detects Vite (`vercel.json` is already included):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. (Optional) Add `VITE_FORMSPREE_ENDPOINT` under **Environment Variables**.
5. Click **Deploy**. All static assets in `public/` (`/resume/...`, `/images/...`, `/certificates/...`, `/projects/...`) are served from the root path automatically.

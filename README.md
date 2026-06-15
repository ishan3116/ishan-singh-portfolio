# Ishan Singh — Portfolio

A modern, fully responsive developer portfolio built from scratch with React, Tailwind CSS, and Framer Motion. It showcases my projects, skills, certifications, and published ML research — with a dark-first design, smooth scroll-reveal animations, and a persistent theme toggle.

> **Live tagline:** Final-year CS undergrad at SRM Institute of Science and Technology. I build scalable systems, publish ML research, and hold AWS & SAP certifications.

<!-- 📸 Add a screenshot of the deployed site here:
     ![Portfolio screenshot](./src/assets/images/screenshot.png) -->

## ✨ Features

- **Dark mode by default** with a light theme toggle (persisted to `localStorage`)
- **Animated hero** with a cycling typing effect and a waving-hand intro
- **Scroll-reveal animations** and staggered card reveals via Framer Motion
- **Interactive project cards** with a tag filter (All / ML / Full Stack / Research) and detail modals
- **Sticky glass navbar** with active-section highlighting and a mobile hamburger menu
- **Accessible**: keyboard-dismissible modal, focus rings, reduced-motion support, semantic markup
- **Fully responsive** across mobile, tablet, and desktop

## 🛠 Tech Stack

| Area        | Tooling                              |
| ----------- | ------------------------------------ |
| Framework   | React 18 (functional components + hooks) |
| Build tool  | Vite                                 |
| Styling     | Tailwind CSS (custom theme, no UI kit) |
| Animation   | Framer Motion                        |
| Routing     | React Router                         |
| Icons       | React Icons                          |
| Fonts       | Inter (Google Fonts)                 |

## 🚀 Run locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev
```

Other scripts:

```bash
npm run build     # production build into /dist
npm run preview   # preview the production build locally
```

## ✏️ Customize the content

All content lives in **`src/data/`** so you can update the site without touching components:

| File                          | What it controls                                  |
| ----------------------------- | ------------------------------------------------- |
| `src/data/projects.js`        | Project cards, descriptions, tech tags, GitHub links |
| `src/data/skills.js`          | Skill categories and the chips inside each        |
| `src/data/certifications.js`  | Certification cards (name, issuer, icon, accent)  |
| `src/data/socialLinks.js`     | Email, location, GitHub, and LinkedIn URLs        |

Other things you may want to edit:

- **Hero text & typing roles** — `src/components/Hero.jsx`
- **Stats numbers** — `src/components/Stats.jsx`
- **"What I do" areas** — `src/components/Expertise.jsx`
- **Education timeline** — `src/components/Resume.jsx` (certifications pull from `src/data/certifications.js`)
- **Research abstract & paper link** — `src/components/Research.jsx`
- **Profile photo** — drop an image at `src/assets/images/profile.jpg` and follow the comment in `src/components/Hero.jsx` (replaces the "IS" arch placeholder)
- **Resume PDF** — replace `public/resume.pdf` with your latest resume
- **Theme colors (purple → cyan) / fonts** — `tailwind.config.js` (accent) and `src/index.css` (surface tokens for dark/light)

### Wire up the contact form (optional)

The contact form currently opens the visitor's mail client with the message prefilled. To collect submissions instead, create a free [Formspree](https://formspree.io) form and update `handleSubmit` in `src/components/Contact.jsx` to `POST` the form data to your endpoint.

## ☁️ Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** and import the repo.
3. Vercel auto-detects Vite. Confirm the defaults:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. Every push to `main` redeploys automatically.

> Prefer the CLI? `npm i -g vercel && vercel`

## 📌 Before you ship — checklist

- [ ] Add your **LinkedIn URL** in `src/data/socialLinks.js`
- [ ] Add the **SkyLy GitHub link** in `src/data/projects.js`
- [ ] Add the **DOI / conference link** for your paper in `src/components/Research.jsx`
- [ ] Replace `public/resume.pdf` with your latest resume
- [ ] Add your **profile photo** (see `src/components/Hero.jsx`)

## 📄 License

[MIT](./LICENSE)

---

Designed and built from scratch by **Ishan Singh**.

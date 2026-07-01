# Luxora AI

**Your AI-Powered Career Operating System.**

A modern, premium SaaS-style career platform for students and professionals — job discovery, AI-matched recommendations, resume tools, ATS scoring, and career roadmaps. Built with a 2026 startup aesthetic (glassmorphism, gradients, bento layouts, Framer Motion micro-interactions) and a dark-mode-first design system.

## ✨ Features

- **AI Job Matching** — personalized recommendations with match scores
- **Job & Internship Discovery** — search by title, company, location, skills; advanced filters
- **Save & Apply** — persisted via localStorage
- **Candidate Dashboard** — analytics, applications, saved jobs, profile completion, ATS resume score
- **Recruiter Dashboard** — job postings, applicant analytics, top candidates
- **Career Roadmaps** — Frontend, Backend, Full Stack, Data Science, AI/ML
- **Resume Builder + ATS Checker** UI
- **Indian job market** — TCS, Infosys, Wipro, Zoho, Swiggy, Zomato, Razorpay, Flipkart, PhonePe, Paytm and more, salaries in INR (₹)
- **Categories** — Startup, Enterprise, Campus Placements, Government & PSU
- **SEO-ready** — per-route metadata, sitemap.xml, robots.txt
- **Mobile-first** responsive design with floating navbar

## 🧱 Tech Stack

- **TanStack Start** (React 19 + Vite 7) with file-based routing
- **Tailwind CSS v4** with a custom design system (`src/styles.css`)
- **Framer Motion** for micro-interactions
- **Recharts** for analytics
- **Lucide React** icons
- **localStorage** for saved jobs, applications and session

## 🗂 Project Structure

```
src/
├── components/       # Navbar, Footer, JobCard
├── data/             # mockData.ts (jobs, companies, roadmaps)
├── lib/              # store.ts (localStorage hooks)
├── routes/           # File-based routes
│   ├── __root.tsx    # Root layout, navbar, footer, gradient bg
│   ├── index.tsx     # Landing (hero + bento grid)
│   ├── jobs.tsx      # Job listing + filters
│   ├── jobs.$id.tsx  # Job detail
│   ├── internships.tsx
│   ├── login.tsx
│   ├── signup.tsx
│   ├── dashboard.tsx    # Candidate dashboard
│   ├── recruiter.tsx    # Recruiter dashboard
│   ├── about.tsx
│   ├── contact.tsx
│   └── sitemap[.]xml.ts
└── styles.css        # Design system (dark theme, glass, gradients)
```

## 🚀 Getting Started

```bash
bun install    # or npm install
bun run dev    # http://localhost:8080
bun run build  # production build
```

## ☁️ Deploying to Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com/new), import the repo.
3. Vercel auto-detects Vite + TanStack Start. No env vars required for the demo.
4. Click **Deploy**.

For custom domains, add them under Vercel → Project → Settings → Domains.

## 📝 Notes

- All data is mocked (`src/data/mockData.ts`) and persisted client-side via localStorage — no backend required.
- To connect a real backend later, swap the mock data + `useLocalStorage` hooks for API calls / a database.

---

Crafted with ♥ to help students and professionals land great roles.

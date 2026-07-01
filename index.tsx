import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Sparkles, Search, FileText, Target, TrendingUp, Building2, Rocket,
  GraduationCap, Landmark, Zap, ArrowRight, Star, BarChart3,
} from "lucide-react";
import { companies, jobs, trendingSkills, roadmaps } from "@/data/mockData";
import { JobCard } from "@/components/JobCard";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const featured = jobs.slice(0, 6);
  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* HERO */}
      <section className="relative pt-10 pb-20 md:pt-16 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="glass mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            Powered by AI · Built for 2026 careers
          </div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Your <span className="gradient-text">AI-Powered</span><br />
            Career Operating System
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Discover internships, jobs, and career paths tailored to you. Build a
            standout resume, score it against ATS, and land offers faster.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/jobs"
              className="group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
              style={{ background: "var(--gradient-primary)" }}
            >
              Explore jobs <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/signup" className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm hover:bg-white/10">
              Create free account
            </Link>
          </div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong mx-auto mt-10 flex max-w-2xl items-center gap-2 rounded-2xl p-2"
          >
            <Search className="ml-3 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search role, company, or skill…"
              className="flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
            />
            <Link
              to="/jobs"
              className="rounded-xl px-4 py-2 text-sm font-medium text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              Search
            </Link>
          </motion.div>
        </motion.div>

        {/* Companies marquee */}
        <div className="mt-16">
          <p className="mb-4 text-center text-xs uppercase tracking-wider text-muted-foreground">
            Trusted talent hiring from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {companies.map((c) => (
              <div key={c.name} className="glass rounded-lg px-3 py-1.5 text-xs text-muted-foreground">
                {c.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENTO */}
      <section className="pb-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Everything you need to land the job</h2>
            <p className="mt-2 text-muted-foreground">A complete career OS — from discovery to offer.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:grid-rows-[repeat(3,minmax(160px,auto))]">
          <BentoCard className="md:col-span-4 md:row-span-2" gradient>
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs">
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> AI Matching Engine
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl">
                  Personalized job recommendations,<br /> ranked by fit.
                </h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Our engine analyzes your skills, experience and goals to surface
                  the roles most likely to convert into interviews.
                </p>
              </div>
              <MiniMatchList />
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-2" icon={<FileText />}>
            <h3 className="mt-3 font-display text-xl font-bold">Resume Builder</h3>
            <p className="mt-1 text-sm text-muted-foreground">Craft a recruiter-ready resume with smart templates.</p>
          </BentoCard>

          <BentoCard className="md:col-span-2" icon={<Target />}>
            <h3 className="mt-3 font-display text-xl font-bold">ATS Score Checker</h3>
            <p className="mt-1 text-sm text-muted-foreground">Upload your resume, get an instant ATS score & fixes.</p>
            <div className="mt-3">
              <ScoreRing value={87} />
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-3" icon={<TrendingUp />}>
            <h3 className="mt-3 font-display text-xl font-bold">Trending Skills</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {trendingSkills.map((s) => (
                <span key={s} className="glass rounded-md px-2 py-1 text-xs">{s}</span>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-3" icon={<BarChart3 />}>
            <h3 className="mt-3 font-display text-xl font-bold">Live Analytics</h3>
            <p className="text-sm text-muted-foreground">Track applications, interviews and offers in one place.</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Stat label="Applied" value="24" />
              <Stat label="Interviews" value="6" />
              <Stat label="Offers" value="2" />
            </div>
          </BentoCard>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="pb-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Opportunities for every path</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
          {[
            { icon: GraduationCap, title: "Campus Placements", desc: "Fresher & new-grad roles from top companies." },
            { icon: Rocket, title: "Startup Jobs", desc: "Fast-paced roles from India's best startups." },
            { icon: Landmark, title: "Government & PSUs", desc: "ISRO, RBI, BHEL and more secure careers." },
            { icon: Building2, title: "Enterprise", desc: "TCS, Infosys, Wipro & global enterprises." },
          ].map((c) => (
            <motion.div
              key={c.title}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 transition-shadow hover:shadow-[0_20px_60px_-20px_rgba(168,85,247,0.25)]"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: "var(--gradient-glow)" }}>
                <c.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="pb-20">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Featured openings</h2>
          <Link to="/jobs" className="text-sm text-primary hover:underline">See all →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((j, i) => <JobCard key={j.id} job={j} index={i} />)}
        </div>
      </section>

      {/* ROADMAPS */}
      <section className="pb-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Career Roadmaps</h2>
        <p className="mt-2 text-muted-foreground">Curated learning paths to level up.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {roadmaps.map((r) => (
            <motion.div key={r.title} whileHover={{ y: -4 }} className="glass rounded-2xl p-5">
              <div className={`inline-block rounded-lg bg-gradient-to-br ${r.color} px-2.5 py-1 text-xs font-semibold text-white`}>
                {r.title}
              </div>
              <ol className="mt-4 space-y-2">
                {r.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 text-sm">
                    <span className="grid h-6 w-6 place-items-center rounded-md bg-white/5 text-xs text-muted-foreground">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-10 text-center md:p-14">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full opacity-40 blur-3xl" style={{ background: "var(--gradient-primary)" }} />
          <Zap className="mx-auto h-8 w-8 text-primary" />
          <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
            Your next role is <span className="gradient-text">one search away</span>.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
            Join thousands of professionals accelerating their careers with Luxora AI.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/signup" className="rounded-xl px-5 py-3 text-sm font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              Get started free
            </Link>
            <Link to="/jobs" className="glass rounded-xl px-5 py-3 text-sm hover:bg-white/10">Browse jobs</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function BentoCard({ children, className = "", icon, gradient = false }: { children: React.ReactNode; className?: string; icon?: React.ReactNode; gradient?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`glass relative overflow-hidden rounded-2xl p-6 ${className}`}
    >
      {gradient && (
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl" style={{ background: "var(--gradient-primary)" }} />
      )}
      {icon && (
        <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: "var(--gradient-glow)" }}>
          <div className="text-primary [&>svg]:h-5 [&>svg]:w-5">{icon}</div>
        </div>
      )}
      <div className="relative">{children}</div>
    </motion.div>
  );
}

function MiniMatchList() {
  const items = jobs.slice(0, 3);
  return (
    <div className="mt-6 space-y-2">
      {items.map((j) => (
        <div key={j.id} className="glass flex items-center justify-between rounded-xl p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-lg text-xs font-bold text-white" style={{ background: j.logo }}>
              {j.company.slice(0, 2)}
            </div>
            <div>
              <div className="text-sm font-medium">{j.title}</div>
              <div className="text-xs text-muted-foreground">{j.company} · {j.location}</div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-primary">
            <Star className="h-3.5 w-3.5" /> {j.matchScore}%
          </div>
        </div>
      ))}
    </div>
  );
}

function ScoreRing({ value }: { value: number }) {
  const r = 26, c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-3">
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={r} stroke="oklch(1 0 0 / 0.1)" strokeWidth="6" fill="none" />
        <circle
          cx="32" cy="32" r={r}
          stroke="url(#g)" strokeWidth="6" fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (c * value) / 100}
          transform="rotate(-90 32 32)"
        />
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.19 295)" />
            <stop offset="100%" stopColor="oklch(0.75 0.18 200)" />
          </linearGradient>
        </defs>
      </svg>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-muted-foreground">ATS score</div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-3 text-center">
      <div className="text-xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

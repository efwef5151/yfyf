import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Bell, Briefcase, Building2, CheckCircle2, FileText, Sparkles,
  TrendingUp, Upload, Target, Bookmark,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { jobs, roadmaps } from "@/data/mockData";
import { useApplications, useSavedJobs, useUser } from "@/lib/store";
import { JobCard } from "@/components/JobCard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Luxora AI" }, { name: "description", content: "Your personalized career dashboard: applications, saved jobs, AI recommendations and more." }] }),
  component: Dashboard,
});

const chartData = [
  { d: "Mon", v: 3 }, { d: "Tue", v: 6 }, { d: "Wed", v: 5 },
  { d: "Thu", v: 9 }, { d: "Fri", v: 12 }, { d: "Sat", v: 8 }, { d: "Sun", v: 14 },
];

function Dashboard() {
  const { user } = useUser();
  const { saved } = useSavedJobs();
  const { apps } = useApplications();
  const savedJobs = jobs.filter((j) => saved.includes(j.id));
  const appliedJobs = jobs.filter((j) => apps.some((a) => a.id === j.id));
  const recs = jobs.slice().sort((a, b) => b.matchScore - a.matchScore).slice(0, 6);
  const profileCompletion = 65;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
        <div className="min-w-0">
          <div className="text-sm text-muted-foreground">Welcome back</div>
          <h1 className="truncate font-display text-3xl font-bold sm:text-4xl">
            {user?.name ?? "Guest"} <span className="gradient-text">👋</span>
          </h1>
        </div>
        <button className="glass rounded-xl p-2.5 hover:bg-white/10" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat icon={<Briefcase />} label="Applications" value={apps.length} />
        <Stat icon={<Bookmark />} label="Saved" value={saved.length} />
        <Stat icon={<CheckCircle2 />} label="Interviews" value={Math.min(3, apps.length)} />
        <Stat icon={<Target />} label="Match avg" value="82%" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Activity this week</h2>
            <div className="text-xs text-muted-foreground">Applications submitted</div>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.19 295)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="oklch(0.72 0.19 295)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="oklch(0.7 0.03 270)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(20,20,30,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="v" stroke="oklch(0.72 0.19 295)" strokeWidth={2.5} fill="url(#grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-primary" /> Profile completion
          </div>
          <div className="mt-4 text-4xl font-bold">{profileCompletion}%</div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">
            <div className="h-full rounded-full" style={{ width: `${profileCompletion}%`, background: "var(--gradient-primary)" }} />
          </div>
          <div className="mt-4 space-y-2 text-xs">
            {["Add education", "Upload resume", "Add 3+ skills"].map((t) => (
              <div key={t} className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold"><FileText className="h-4 w-4 text-primary" /> Resume</div>
          <div className="mt-4 rounded-xl border border-dashed border-white/10 p-6 text-center">
            <Upload className="mx-auto h-6 w-6 text-muted-foreground" />
            <div className="mt-2 text-sm">Drop your resume here</div>
            <div className="text-xs text-muted-foreground">PDF, DOCX up to 5MB</div>
            <button className="mt-3 rounded-lg px-3 py-1.5 text-xs font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              Upload file
            </button>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold"><Target className="h-4 w-4 text-primary" /> ATS Resume Score</div>
          <div className="mt-4 text-5xl font-bold gradient-text">87</div>
          <p className="mt-1 text-xs text-muted-foreground">Great structure — try adding measurable impact metrics.</p>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold"><TrendingUp className="h-4 w-4 text-primary" /> Career Roadmap</div>
          <div className="mt-3 space-y-2">
            {roadmaps.slice(0, 3).map((r) => (
              <div key={r.title} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-sm">
                <span>{r.title}</span>
                <span className="text-xs text-muted-foreground">6 steps</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">AI Recommended for you</h2>
          <Link to="/jobs" className="text-sm text-primary hover:underline">See all</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recs.map((j, i) => <JobCard key={j.id} job={j} index={i} />)}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <Panel title="Saved jobs" empty="Bookmark jobs to see them here." jobs={savedJobs.slice(0, 4)} />
        <Panel title="Applications" empty="No applications yet. Start applying!" jobs={appliedJobs.slice(0, 4)} />
      </section>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2 text-muted-foreground [&>svg]:h-4 [&>svg]:w-4">
        {icon}<span className="text-xs">{label}</span>
      </div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
    </motion.div>
  );
}

function Panel({ title, jobs, empty }: { title: string; jobs: typeof import("@/data/mockData").jobs; empty: string }) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-display text-lg font-bold">{title}</h3>
      {jobs.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-muted-foreground">
          <Building2 className="mx-auto mb-2 h-6 w-6" />
          {empty}
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {jobs.map((j) => (
            <Link
              key={j.id} to="/jobs/$id" params={{ id: j.id }}
              className="flex items-center justify-between rounded-xl bg-white/5 p-3 hover:bg-white/10"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-bold text-white" style={{ background: j.logo }}>
                  {j.company.slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{j.title}</div>
                  <div className="truncate text-xs text-muted-foreground">{j.company} · {j.location}</div>
                </div>
              </div>
              <div className="text-xs text-primary">{j.matchScore}%</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

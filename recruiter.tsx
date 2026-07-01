import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plus, Users, Briefcase, TrendingUp, Eye, MoreHorizontal } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { jobs } from "@/data/mockData";

export const Route = createFileRoute("/recruiter")({
  head: () => ({ meta: [{ title: "Recruiter Dashboard — Luxora AI" }, { name: "description", content: "Post jobs, review candidates and track hiring analytics with Luxora AI for recruiters." }] }),
  component: RecruiterDashboard,
});

const chartData = [
  { d: "W1", v: 12 }, { d: "W2", v: 20 }, { d: "W3", v: 18 },
  { d: "W4", v: 30 }, { d: "W5", v: 24 }, { d: "W6", v: 35 },
];

function RecruiterDashboard() {
  const postings = jobs.slice(0, 6);
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
        <div className="min-w-0">
          <div className="text-sm text-muted-foreground">Recruiter workspace</div>
          <h1 className="truncate font-display text-3xl font-bold sm:text-4xl">Hiring Overview</h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
          <Plus className="h-4 w-4" /> Post a job
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat icon={<Briefcase />} label="Active jobs" value="14" />
        <Stat icon={<Users />} label="Candidates" value="1,286" />
        <Stat icon={<Eye />} label="Views" value="24.3k" />
        <Stat icon={<TrendingUp />} label="Hire rate" value="7.4%" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-bold">Applications over time</h2>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <defs>
                  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.19 295)" />
                    <stop offset="100%" stopColor="oklch(0.75 0.18 200)" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="oklch(0.7 0.03 270)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(20,20,30,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                <Bar dataKey="v" fill="url(#bg)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-lg font-bold">Top candidates</h3>
          <div className="mt-4 space-y-3">
            {["Aarav Sharma", "Priya Menon", "Rahul Verma", "Ishita Roy"].map((n, i) => (
              <div key={n} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white" style={{ background: "var(--gradient-primary)" }}>
                    {n.split(" ").map((x) => x[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{n}</div>
                    <div className="text-xs text-muted-foreground">{92 - i * 3}% match</div>
                  </div>
                </div>
                <button className="glass rounded-lg px-2 py-1 text-xs hover:bg-white/10">View</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="mb-4 font-display text-2xl font-bold">Job postings</h2>
        <div className="glass overflow-hidden rounded-2xl">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 border-b border-white/5 px-5 py-3 text-xs text-muted-foreground md:grid">
            <div>Role</div><div>Location</div><div>Applicants</div><div>Status</div><div />
          </div>
          {postings.map((j) => (
            <motion.div
              key={j.id}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-white/5 px-5 py-4 last:border-0 md:grid-cols-[2fr_1fr_1fr_1fr_auto]"
            >
              <div className="min-w-0">
                <div className="truncate font-medium">{j.title}</div>
                <div className="truncate text-xs text-muted-foreground">{j.company} · {j.type}</div>
              </div>
              <div className="hidden text-sm text-muted-foreground md:block">{j.location}</div>
              <div className="hidden text-sm md:block">{j.applicants}</div>
              <div className="hidden md:block">
                <span className="glass rounded-full px-2.5 py-1 text-xs">Active</span>
              </div>
              <button className="glass rounded-lg p-1.5 hover:bg-white/10"><MoreHorizontal className="h-4 w-4" /></button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2 text-muted-foreground [&>svg]:h-4 [&>svg]:w-4">{icon}<span className="text-xs">{label}</span></div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
    </div>
  );
}

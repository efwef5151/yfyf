import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Target, Users, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Luxora AI" },
    { name: "description", content: "Luxora AI is building the AI-powered career operating system for the next generation of students and professionals." },
    { property: "og:title", content: "About — Luxora AI" },
    { property: "og:description", content: "The AI-powered career OS for the next generation." },
  ] }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> About Luxora AI
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
          Careers, <span className="gradient-text">re-imagined</span> for the AI era.
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Luxora AI is a career operating system built for students, freshers, and professionals in
          India. We combine intelligent job matching, resume tooling, and structured learning paths
          into a single, delightful product.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { icon: Target, title: "Our Mission", body: "Give every candidate an unfair advantage through AI-native career tools." },
          { icon: Zap, title: "Our Speed", body: "Ship weekly. Listen to users. Compound quality over time." },
          { icon: Users, title: "Our Users", body: "From tier-3 college freshers to senior ICs, we build for all of India." },
        ].map((c) => (
          <div key={c.title} className="glass rounded-2xl p-6">
            <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: "var(--gradient-glow)" }}>
              <c.icon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold">{c.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.body}</p>
          </div>
        ))}
      </div>

      <div className="glass mt-10 rounded-3xl p-8">
        <h2 className="font-display text-2xl font-bold">By the numbers</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["120k+", "Candidates"], ["8k+", "Companies"], ["42k+", "Jobs matched"], ["94%", "Satisfaction"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-white/5 p-4 text-center">
              <div className="text-3xl font-bold gradient-text">{v}</div>
              <div className="text-xs text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

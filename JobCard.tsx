import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bookmark, BookmarkCheck, MapPin, Briefcase, Sparkles } from "lucide-react";
import type { Job } from "@/data/mockData";
import { useSavedJobs } from "@/lib/store";

export function JobCard({ job, index = 0 }: { job: Job; index?: number }) {
  const { isSaved, toggle } = useSavedJobs();
  const saved = isSaved(job.id);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
      whileHover={{ y: -3 }}
      className="glass group relative rounded-2xl p-5 transition-shadow hover:shadow-[0_20px_60px_-20px_rgba(168,85,247,0.3)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-bold text-white"
            style={{ background: job.logo }}
          >
            {job.company.slice(0, 2)}
          </div>
          <div className="min-w-0">
            <Link
              to="/jobs/$id"
              params={{ id: job.id }}
              className="block truncate font-semibold hover:underline underline-offset-4"
            >
              {job.title}
            </Link>
            <div className="truncate text-xs text-muted-foreground">
              {job.company} · {job.posted}
            </div>
          </div>
        </div>
        <button
          onClick={() => toggle(job.id)}
          aria-label="Save job"
          className="glass rounded-lg p-1.5 hover:bg-white/10"
        >
          {saved ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4" />}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <span className="glass flex items-center gap-1 rounded-full px-2.5 py-1">
          <MapPin className="h-3 w-3" /> {job.location}
        </span>
        <span className="glass flex items-center gap-1 rounded-full px-2.5 py-1">
          <Briefcase className="h-3 w-3" /> {job.workMode}
        </span>
        <span className="glass rounded-full px-2.5 py-1">{job.type}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.skills.slice(0, 3).map((s) => (
          <span key={s} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-muted-foreground">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
        <div className="text-sm font-medium">{job.salary}</div>
        <div className="flex items-center gap-1 text-xs text-primary">
          <Sparkles className="h-3.5 w-3.5" /> {job.matchScore}% match
        </div>
      </div>
    </motion.div>
  );
}

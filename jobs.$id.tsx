import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, Bookmark, BookmarkCheck, MapPin, Briefcase, Users, Sparkles, CheckCircle2 } from "lucide-react";
import { jobs } from "@/data/mockData";
import { useApplications, useSavedJobs } from "@/lib/store";

export const Route = createFileRoute("/jobs/$id")({
  loader: ({ params }) => {
    const job = jobs.find((j) => j.id === params.id);
    if (!job) throw notFound();
    return { job };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.job.title} at ${loaderData.job.company} — Luxora AI` },
          { name: "description", content: `${loaderData.job.title} role at ${loaderData.job.company} in ${loaderData.job.location}. ${loaderData.job.workMode} · ${loaderData.job.salary}.` },
          { property: "og:title", content: `${loaderData.job.title} at ${loaderData.job.company}` },
          { property: "og:description", content: `${loaderData.job.workMode} · ${loaderData.job.location} · ${loaderData.job.salary}` },
        ]
      : [{ title: "Job — Luxora AI" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <h1 className="font-display text-3xl font-bold">Job not found</h1>
      <p className="mt-2 text-muted-foreground">The role may have been closed or moved.</p>
      <Link to="/jobs" className="mt-6 inline-flex glass rounded-lg px-4 py-2 text-sm">Back to jobs</Link>
    </div>
  ),
  component: JobDetail,
});

function JobDetail() {
  const { job } = Route.useLoaderData();
  const { isSaved, toggle } = useSavedJobs();
  const { hasApplied, apply } = useApplications();
  const saved = isSaved(job.id);
  const applied = hasApplied(job.id);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Link to="/jobs" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to jobs
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-3xl p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-lg font-bold text-white" style={{ background: job.logo }}>
              {job.company.slice(0, 2)}
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-bold md:text-3xl">{job.title}</h1>
              <div className="mt-1 text-sm text-muted-foreground">{job.company} · Posted {job.posted}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toggle(job.id)} className="glass rounded-xl px-3 py-2 text-sm hover:bg-white/10 inline-flex items-center gap-1.5">
              {saved ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4" />}
              {saved ? "Saved" : "Save"}
            </button>
            <button
              onClick={() => apply(job.id)}
              disabled={applied}
              className="rounded-xl px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-70 inline-flex items-center gap-1.5"
              style={{ background: "var(--gradient-primary)" }}
            >
              {applied ? <><CheckCircle2 className="h-4 w-4" /> Applied</> : "Apply now"}
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          <Chip icon={<MapPin className="h-3.5 w-3.5" />}>{job.location}</Chip>
          <Chip icon={<Briefcase className="h-3.5 w-3.5" />}>{job.workMode}</Chip>
          <Chip>{job.type}</Chip>
          <Chip>{job.experience}</Chip>
          <Chip icon={<Users className="h-3.5 w-3.5" />}>{job.applicants} applicants</Chip>
        </div>
      </motion.div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="glass rounded-2xl p-6 md:col-span-2">
          <h2 className="font-display text-xl font-bold">About the role</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{job.description}</p>

          <h3 className="mt-6 text-sm font-semibold">Required skills</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {job.skills.map((s: string) => (
              <span key={s} className="glass rounded-md px-2.5 py-1 text-xs">{s}</span>
            ))}
          </div>

          <h3 className="mt-6 text-sm font-semibold">Responsibilities</h3>
          <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
            {["Design, build and ship features end-to-end", "Collaborate cross-functionally with design and PM",
              "Contribute to architecture and code review", "Own quality — testing, performance and reliability"].map((r) => (
              <li key={r} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {r}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-2xl p-6">
            <div className="text-xs text-muted-foreground">Compensation</div>
            <div className="mt-1 text-xl font-semibold">{job.salary}</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-primary" /> AI Match Score
            </div>
            <div className="mt-3 text-4xl font-bold gradient-text">{job.matchScore}%</div>
            <p className="mt-1 text-xs text-muted-foreground">Based on your profile & skills.</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">
              <div className="h-full rounded-full" style={{ width: `${job.matchScore}%`, background: "var(--gradient-primary)" }} />
            </div>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="text-sm font-semibold">About {job.company}</div>
            <p className="mt-2 text-xs text-muted-foreground">
              {job.company} is one of the most respected teams shipping products at scale. Learn more on their careers page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Chip({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <span className="glass inline-flex items-center gap-1 rounded-full px-2.5 py-1">
      {icon} {children}
    </span>
  );
}

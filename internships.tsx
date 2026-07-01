import { createFileRoute } from "@tanstack/react-router";
import { jobs } from "@/data/mockData";
import { JobCard } from "@/components/JobCard";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Internships — Luxora AI" },
      { name: "description", content: "Discover paid internships at India's top startups and enterprises. Remote, hybrid & on-site opportunities for students." },
      { property: "og:title", content: "Internships — Luxora AI" },
      { property: "og:description", content: "Paid internships at India's top companies." },
    ],
  }),
  component: InternshipsPage,
});

function InternshipsPage() {
  const list = jobs.filter((j) => j.type === "Internship");
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-2 text-sm text-muted-foreground">For students</div>
      <h1 className="font-display text-4xl font-bold">Internships that <span className="gradient-text">launch careers</span></h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        {list.length} live internships from India's most sought-after startups and enterprises.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((j, i) => <JobCard key={j.id} job={j} index={i} />)}
      </div>
    </div>
  );
}

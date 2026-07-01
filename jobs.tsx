import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { jobs } from "@/data/mockData";
import { JobCard } from "@/components/JobCard";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Jobs — Luxora AI" },
      { name: "description", content: "Browse thousands of AI-matched tech jobs across India — remote, hybrid and on-site opportunities." },
      { property: "og:title", content: "Jobs — Luxora AI" },
      { property: "og:description", content: "AI-matched tech jobs across India." },
    ],
  }),
  component: JobsPage,
});

const cities = ["All", "Bengaluru", "Hyderabad", "Pune", "Mumbai", "Delhi", "Noida", "Gurugram", "Chennai", "Indore"];
const modes = ["All", "Remote", "Hybrid", "On-site"];
const types = ["All", "Full-time", "Internship", "Fresher", "Contract"];

function JobsPage() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("All");
  const [mode, setMode] = useState("All");
  const [type, setType] = useState("All");

  const filtered = useMemo(() => {
    const s = q.toLowerCase().trim();
    return jobs.filter((j) => {
      if (city !== "All" && j.location !== city) return false;
      if (mode !== "All" && j.workMode !== mode) return false;
      if (type !== "All" && j.type !== type) return false;
      if (!s) return true;
      return (
        j.title.toLowerCase().includes(s) ||
        j.company.toLowerCase().includes(s) ||
        j.skills.some((sk) => sk.toLowerCase().includes(s))
      );
    });
  }, [q, city, mode, type]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-2 text-sm text-muted-foreground">Explore</div>
      <h1 className="font-display text-4xl font-bold">All Jobs</h1>
      <p className="mt-2 text-muted-foreground">{filtered.length} openings matched to your search.</p>

      <div className="glass-strong mt-6 flex flex-col gap-3 rounded-2xl p-3 md:flex-row md:items-center">
        <div className="flex flex-1 items-center gap-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title, company, or skill"
            className="flex-1 bg-transparent px-1 py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <FilterSelect label="Location" value={city} setValue={setCity} options={cities} />
          <FilterSelect label="Mode" value={mode} setValue={setMode} options={modes} />
          <FilterSelect label="Type" value={type} setValue={setType} options={types} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass mt-10 rounded-2xl p-12 text-center">
          <div className="text-lg font-semibold">No jobs match your filters</div>
          <p className="mt-1 text-sm text-muted-foreground">Try broadening your search.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((j, i) => <JobCard key={j.id} job={j} index={i} />)}
        </div>
      )}
    </div>
  );
}

function FilterSelect({ label, value, setValue, options }: { label: string; value: string; setValue: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={(e) => setValue(e.target.value)}
      aria-label={label}
      className="glass rounded-lg bg-transparent px-3 py-2 text-sm outline-none [&>option]:bg-background"
    >
      {options.map((o) => <option key={o} value={o}>{label}: {o}</option>)}
    </select>
  );
}

export type WorkMode = "Remote" | "Hybrid" | "On-site";
export type JobType = "Full-time" | "Internship" | "Contract" | "Fresher";

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  workMode: WorkMode;
  type: JobType;
  salary: string;
  experience: string;
  posted: string;
  skills: string[];
  description: string;
  category: "startup" | "corporate" | "government" | "campus";
  matchScore: number;
  applicants: number;
}

const co = (name: string, color: string) => ({ name, logo: color });

export const companies = [
  co("Google", "#4285F4"),
  co("Microsoft", "#00A4EF"),
  co("Amazon", "#FF9900"),
  co("TCS", "#0070C0"),
  co("Infosys", "#007CC3"),
  co("Wipro", "#341C53"),
  co("HCL", "#0075C9"),
  co("Tech Mahindra", "#E31837"),
  co("Zoho", "#C8202F"),
  co("Swiggy", "#FC8019"),
  co("Zomato", "#E23744"),
  co("Razorpay", "#0C2451"),
  co("Flipkart", "#2874F0"),
  co("PhonePe", "#5F259F"),
  co("Paytm", "#00BAF2"),
];

const cities = ["Bengaluru", "Hyderabad", "Pune", "Mumbai", "Delhi", "Noida", "Gurugram", "Chennai", "Indore"];
const modes: WorkMode[] = ["Remote", "Hybrid", "On-site"];
const skillPool = [
  ["React", "TypeScript", "Tailwind", "Next.js"],
  ["Node.js", "PostgreSQL", "Redis", "GraphQL"],
  ["Python", "Django", "FastAPI", "AWS"],
  ["Java", "Spring Boot", "Microservices", "Kafka"],
  ["Go", "Kubernetes", "Docker", "gRPC"],
  ["TensorFlow", "PyTorch", "NLP", "Pandas"],
  ["Flutter", "Kotlin", "Swift", "Firebase"],
];

const titles = [
  { t: "Frontend Engineer", cat: "corporate" as const },
  { t: "Backend Engineer Intern", cat: "startup" as const, type: "Internship" as JobType },
  { t: "Full Stack Developer", cat: "startup" as const },
  { t: "Data Scientist", cat: "corporate" as const },
  { t: "ML Research Intern", cat: "startup" as const, type: "Internship" as JobType },
  { t: "Product Designer", cat: "startup" as const },
  { t: "DevOps Engineer", cat: "corporate" as const },
  { t: "Software Engineer Trainee", cat: "campus" as const, type: "Fresher" as JobType },
  { t: "Graduate Engineer", cat: "campus" as const, type: "Fresher" as JobType },
  { t: "Scientist B — ISRO", cat: "government" as const },
  { t: "Assistant Manager — BHEL", cat: "government" as const },
  { t: "iOS Developer", cat: "corporate" as const },
  { t: "AI/ML Engineer", cat: "startup" as const },
  { t: "SRE Intern", cat: "startup" as const, type: "Internship" as JobType },
  { t: "Analyst — RBI", cat: "government" as const },
];

function seededRand(i: number) {
  const x = Math.sin(i * 9283.13) * 10000;
  return x - Math.floor(x);
}

export const jobs: Job[] = Array.from({ length: 42 }).map((_, i) => {
  const seed = i + 1;
  const tItem = titles[i % titles.length];
  const company = companies[i % companies.length];
  const city = cities[Math.floor(seededRand(seed) * cities.length)];
  const mode = modes[Math.floor(seededRand(seed + 1) * modes.length)];
  const skills = skillPool[i % skillPool.length];
  const type: JobType = tItem.type ?? "Full-time";
  const baseSalary = type === "Internship" ? 15000 + Math.floor(seededRand(seed + 3) * 40000)
    : 400000 + Math.floor(seededRand(seed + 3) * 3600000);
  const salary = type === "Internship"
    ? `₹${baseSalary.toLocaleString("en-IN")} / month`
    : `₹${(baseSalary / 100000).toFixed(1)} - ${((baseSalary + 500000) / 100000).toFixed(1)} LPA`;
  return {
    id: `job-${seed}`,
    title: tItem.t,
    company: company.name,
    logo: company.logo,
    location: city,
    workMode: mode,
    type,
    salary,
    experience: type === "Internship" ? "0 yrs" : type === "Fresher" ? "0-1 yrs" : `${1 + (i % 5)}-${3 + (i % 5)} yrs`,
    posted: `${1 + (i % 14)}d ago`,
    skills,
    description:
      `Join ${company.name} to build products used by millions. Work with a world-class team on ${skills[0]} and ${skills[1]} across modern cloud infrastructure. We value ownership, craft, and speed.`,
    category: tItem.cat,
    matchScore: 60 + Math.floor(seededRand(seed + 7) * 40),
    applicants: 20 + Math.floor(seededRand(seed + 9) * 400),
  };
});

export const trendingSkills = [
  "React", "TypeScript", "Next.js", "Python", "AWS", "Kubernetes",
  "GenAI", "LangChain", "PyTorch", "Rust", "Go", "System Design",
];

export const roadmaps = [
  { title: "Frontend", steps: ["HTML/CSS/JS", "React + TS", "State & Data", "Testing", "Performance", "Design Systems"], color: "from-fuchsia-500 to-purple-500" },
  { title: "Backend", steps: ["Node/Python", "REST & GraphQL", "SQL + NoSQL", "Auth & Security", "Queues & Cache", "Distributed Systems"], color: "from-cyan-500 to-blue-500" },
  { title: "Full Stack", steps: ["Web Fundamentals", "React + Node", "Databases", "DevOps Basics", "System Design", "Product Sense"], color: "from-emerald-500 to-teal-500" },
  { title: "Data Science", steps: ["Python + Stats", "Pandas/Numpy", "ML Foundations", "Deep Learning", "MLOps", "Case Studies"], color: "from-amber-500 to-orange-500" },
  { title: "AI / ML", steps: ["Math + Python", "Classical ML", "Neural Nets", "LLMs & RAG", "Agents", "Research"], color: "from-rose-500 to-pink-500" },
];

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { useUser } from "@/lib/store";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — Luxora AI" }, { name: "description", content: "Create your free Luxora AI account and start your AI-powered career journey." }] }),
  component: SignupPage,
});

function SignupPage() {
  const { setUser } = useUser();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"candidate" | "recruiter">("candidate");
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-strong w-full rounded-3xl p-8">
        <div className="mb-6 flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: "var(--gradient-primary)" }}>
            <Sparkles className="h-4 w-4 text-black" />
          </div>
          <div className="font-display text-lg font-bold">Create your account</div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setUser({ name: name || email.split("@")[0], email, role });
            nav({ to: role === "recruiter" ? "/recruiter" : "/dashboard" });
          }}
          className="space-y-3"
        >
          <Field label="Full name" value={name} onChange={setName} placeholder="Ada Lovelace" />
          <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@company.com" />
          <div>
            <span className="mb-1 block text-xs text-muted-foreground">I'm signing up as</span>
            <div className="grid grid-cols-2 gap-2">
              {(["candidate", "recruiter"] as const).map((r) => (
                <button type="button" key={r} onClick={() => setRole(r)}
                  className={`rounded-lg px-3 py-2 text-sm capitalize ${role === r ? "text-primary-foreground" : "glass hover:bg-white/10"}`}
                  style={role === r ? { background: "var(--gradient-primary)" } : undefined}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <button className="mt-2 w-full rounded-xl px-4 py-2.5 text-sm font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            Create account
          </button>
        </form>
        <div className="mt-4 text-center text-xs text-muted-foreground">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
        </div>
      </motion.div>
    </div>
  );
}

function Field({ label, type = "text", value, onChange, placeholder }: { label: string; type?: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-muted-foreground">{label}</span>
      <input
        required type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="glass w-full rounded-lg bg-transparent px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/60"
      />
    </label>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — Luxora AI" },
    { name: "description", content: "Get in touch with the Luxora AI team for partnerships, support, or press inquiries." },
    { property: "og:title", content: "Contact — Luxora AI" },
    { property: "og:description", content: "Get in touch with Luxora AI." },
  ] }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-2 text-sm text-muted-foreground">Get in touch</div>
      <h1 className="font-display text-4xl font-bold md:text-5xl">Let's <span className="gradient-text">talk</span>.</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Partnerships, feedback or just want to say hi? We reply within 24 hours.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.5fr]">
        <div className="space-y-4">
          <Info icon={<Mail />} label="Email" value="hello@luxora.ai" />
          <Info icon={<MessageSquare />} label="Support" value="support@luxora.ai" />
          <Info icon={<MapPin />} label="HQ" value="Bengaluru, India" />
        </div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="glass-strong space-y-3 rounded-3xl p-6"
        >
          <Field label="Name" placeholder="Your name" />
          <Field label="Email" type="email" placeholder="you@company.com" />
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Message</span>
            <textarea required rows={5} placeholder="How can we help?"
              className="glass w-full rounded-lg bg-transparent px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/60" />
          </label>
          <button className="w-full rounded-xl px-4 py-2.5 text-sm font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            {sent ? "Sent ✓" : "Send message"}
          </button>
        </motion.form>
      </div>
    </div>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: "var(--gradient-glow)" }}>
        <div className="text-primary [&>svg]:h-4 [&>svg]:w-4">{icon}</div>
      </div>
      <div className="mt-3 text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  );
}

function Field({ label, type = "text", placeholder }: { label: string; type?: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-muted-foreground">{label}</span>
      <input required type={type} placeholder={placeholder}
        className="glass w-full rounded-lg bg-transparent px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/60" />
    </label>
  );
}

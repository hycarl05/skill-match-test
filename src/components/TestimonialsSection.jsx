import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";

const testimonials = [
  {
    quote:
      "Skill Match helped me understand exactly which skills I needed before moving into my next role.",
    name: "Demo User",
    role: "Data Analyst",
  },
  {
    quote:
      "Instead of searching manually for training, we can identify our team's gaps and find relevant programs much faster.",
    name: "Demo Company",
    role: "HR Manager",
  },
  {
    quote: "Our training programs can be matched to actual skills demand.",
    name: "Demo Training Provider",
    role: "Program Director",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 md:py-28">
      <div className="container-shell flex flex-col gap-12">
        <SectionHeader eyebrow="Early Feedback" title="Skills Create Opportunities." align="center" />

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-5 rounded-xl2 border border-line bg-white p-7 shadow-card"
            >
              <Quote size={22} strokeWidth={1.6} className="text-momentum-300" />
              <p className="text-sm leading-relaxed text-ink-soft">"{t.quote}"</p>
              <div className="mt-auto flex flex-col gap-0.5 border-t border-line pt-4">
                <span className="text-sm font-semibold text-ink">{t.name}</span>
                <span className="text-xs text-ink-faint">{t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-ink-faint">
          Demo testimonials shown for illustration — Skill Match is a new platform.
        </p>
      </div>
    </section>
  );
}

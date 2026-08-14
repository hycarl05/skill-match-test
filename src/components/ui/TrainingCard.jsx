import { motion } from "framer-motion";
import { Star, Clock, MonitorPlay } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

export default function TrainingCard({ program, delay = 0 }) {
  const { title, provider, category, skills, roles, duration, format, match, rating } = program;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-5 rounded-xl2 border border-line bg-white p-6 shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="eyebrow">{category}</span>
          <h3 className="mt-1.5 text-lg font-semibold leading-snug text-ink">{title}</h3>
          <p className="mt-1 text-sm text-ink-soft">{provider}</p>
        </div>
        <div className="flex shrink-0 flex-col items-center rounded-xl bg-readiness-50 px-3 py-2 text-center">
          <span className="num-stat text-base font-semibold text-readiness-600">{match}%</span>
          <span className="text-[10px] uppercase tracking-wide text-readiness-600/80">Match</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-line bg-paper-alt px-3 py-1 text-xs font-medium text-ink-soft"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-1.5 border-t border-line pt-4 text-xs text-ink-faint">
        <span>
          Relevant Roles:{" "}
          <span className="text-ink-soft font-medium">{roles.join(", ")}</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Clock size={14} strokeWidth={2} /> {duration}
          </span>
          <span className="flex items-center gap-1.5">
            <MonitorPlay size={14} strokeWidth={2} /> {format}
          </span>
          <span className="flex items-center gap-1 num-stat text-ink">
            <Star size={14} strokeWidth={2} className="fill-signal-400 text-signal-400" />
            {rating.toFixed(1)}
          </span>
        </div>
      </div>

      <PrimaryButton className="w-full">View Training</PrimaryButton>
    </motion.div>
  );
}

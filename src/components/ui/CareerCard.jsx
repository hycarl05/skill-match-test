import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CareerCard({ name, paths, skills, training, delay = 0 }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group flex flex-col gap-5 rounded-xl2 border border-line bg-white p-6 text-left shadow-card transition-colors duration-200 hover:border-momentum-300"
    >
      <div className="flex items-start justify-between">
        <h3 className="text-base font-semibold text-ink pr-4">{name}</h3>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-alt text-ink-soft transition-all duration-200 group-hover:bg-momentum-500 group-hover:text-white">
          <ArrowUpRight size={16} strokeWidth={2} />
        </span>
      </div>
      <dl className="flex flex-col gap-2 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-ink-faint">Career Paths</dt>
          <dd className="num-stat font-semibold text-ink">{paths}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-ink-faint">Skills</dt>
          <dd className="num-stat font-semibold text-ink">{skills}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-ink-faint">Training Options</dt>
          <dd className="num-stat font-semibold text-readiness-600">{training}</dd>
        </div>
      </dl>
    </motion.button>
  );
}

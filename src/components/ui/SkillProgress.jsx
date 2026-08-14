import { motion } from "framer-motion";

export default function SkillProgress({ name, value, size = "md", delay = 0 }) {
  const barHeight = size === "sm" ? "h-1.5" : "h-2";
  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className="flex flex-col gap-1.5">
      <div className={`flex items-center justify-between ${textSize}`}>
        <span className="font-medium text-ink-soft">{name}</span>
        <span className="num-stat font-semibold text-ink">{value}%</span>
      </div>
      <div className={`w-full ${barHeight} rounded-full bg-paper-deep overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          className={`${barHeight} rounded-full ${
            value >= 75
              ? "bg-readiness-500"
              : value >= 50
              ? "bg-momentum-500"
              : "bg-signal-500"
          }`}
        />
      </div>
    </div>
  );
}

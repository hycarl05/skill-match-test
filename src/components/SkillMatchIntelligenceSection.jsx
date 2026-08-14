import { motion } from "framer-motion";
import { Network } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import { intelligenceNodes, marketingFlow } from "../data/careers";

function NetworkVisual() {
  const radius = 42;
  const center = 50;

  const positions = intelligenceNodes.map((label, i) => {
    const angle = (i / intelligenceNodes.length) * 2 * Math.PI - Math.PI / 2;
    return {
      label,
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  });

  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        {positions.map((pos, i) => (
          <motion.line
            key={pos.label}
            x1={center}
            y1={center}
            x2={pos.x}
            y2={pos.y}
            stroke="#B6B1F4"
            strokeWidth="0.4"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="absolute left-1/2 top-1/2 flex w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-momentum-200 bg-white p-3 text-center shadow-lift md:w-40 md:p-4"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-momentum-500 text-white md:h-9 md:w-9">
          <Network size={16} strokeWidth={2} />
        </span>
        <span className="text-[11px] font-semibold leading-tight text-ink md:text-xs">
          Skill Match Intelligence
        </span>
      </motion.div>

      {positions.map((pos, i) => (
        <motion.div
          key={pos.label}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, delay: 0.5 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-paper px-2.5 py-1.5 text-center text-[10px] font-medium leading-tight text-ink-soft shadow-sm sm:text-[11px]"
        >
          {pos.label}
        </motion.div>
      ))}
    </div>
  );
}

export default function SkillMatchIntelligenceSection() {
  return (
    <section className="py-24 md:py-28">
      <div className="container-shell flex flex-col gap-16">
        <SectionHeader
          eyebrow="Powered by Skill Match Intelligence"
          title="Connecting the Dots Between Careers, Skills and Training."
          align="center"
        />

        <NetworkVisual />

        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-xl2 border border-line bg-white p-8 shadow-card">
          <div className="flex flex-wrap items-center justify-center gap-3 text-center">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wide text-ink-faint">
                Current Role
              </span>
              <span className="text-sm font-semibold text-ink">{marketingFlow.currentRole}</span>
            </div>
            <span className="px-2 text-ink-faint">→</span>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wide text-ink-faint">
                Target Role
              </span>
              <span className="text-sm font-semibold text-momentum-600">
                {marketingFlow.targetRole}
              </span>
            </div>
          </div>

          <div className="h-px w-full bg-line" />

          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-[11px] uppercase tracking-wide text-ink-faint">Skill Gaps</span>
            <div className="flex flex-wrap justify-center gap-2">
              {marketingFlow.skillGaps.map((gap) => (
                <span
                  key={gap}
                  className="rounded-full bg-signal-50 px-3 py-1 text-xs font-medium text-signal-600"
                >
                  {gap}
                </span>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-line" />

          <div className="flex flex-col items-center gap-3">
            <span className="text-[11px] uppercase tracking-wide text-ink-faint">
              Recommended Training
            </span>
            <div className="grid w-full gap-2.5 sm:grid-cols-3">
              {marketingFlow.recommended.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-center gap-2 rounded-xl bg-paper-alt p-3.5 text-center"
                >
                  <span className="text-xs font-medium text-ink">{item.title}</span>
                  <span className="num-stat rounded-full bg-readiness-50 px-2.5 py-1 text-[11px] font-semibold text-readiness-600">
                    {item.match}% Match
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

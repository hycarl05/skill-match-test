import { motion } from "framer-motion";
import { Check, Users2, Gauge } from "lucide-react";
import PrimaryButton from "./ui/PrimaryButton";
import SecondaryButton from "./ui/SecondaryButton";
import { workforceMetrics, workforceGaps } from "../data/careers";

const benefits = [
  "Workforce skills visibility",
  "Role and competency mapping",
  "Team skill gap analysis",
  "Training recommendations",
  "Training provider discovery",
  "Employee development tracking",
];

const gapColor = {
  "High Gap": "bg-signal-500/20 text-signal-400",
  "Medium Gap": "bg-momentum-400/25 text-momentum-200",
  "Low Gap": "bg-readiness-400/20 text-readiness-400",
};

export default function CompanySection() {
  return (
    <section id="for-companies" className="bg-ink py-24 text-white md:py-28">
      <div className="container-shell grid gap-16 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <span className="eyebrow text-momentum-300">Skill Match for Business</span>
          <h2 className="text-3xl font-semibold leading-[1.12] tracking-tight text-white md:text-[2.75rem]">
            Build the Skills Your Workforce Needs Next.
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-white/70">
            Understand workforce capabilities, identify critical skill gaps and connect your
            organisation with the training providers and trainers who can help close them.
          </p>

          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm text-white/80">
                <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-readiness-400" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton>Explore Skill Match for Business</PrimaryButton>
            <SecondaryButton tone="light">Request a Demo</SecondaryButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl2 border border-white/10 bg-white/[0.04] p-6 shadow-panel backdrop-blur"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-white">
              <Users2 size={16} strokeWidth={2} /> Workforce Overview
            </span>
            <Gauge size={16} strokeWidth={2} className="text-momentum-300" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {workforceMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <span className="num-stat text-2xl font-semibold text-white">{metric.value}</span>
                <p className="mt-1 text-xs leading-snug text-white/55">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-white/50">
              Skill Gap Indicators
            </span>
            {workforceGaps.map((gap) => (
              <div
                key={gap.name}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <span className="text-sm text-white/85">{gap.name}</span>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${gapColor[gap.level]}`}
                >
                  {gap.level}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

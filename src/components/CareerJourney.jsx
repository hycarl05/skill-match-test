import { motion } from "framer-motion";
import { Target, Flag, ListChecks, AlertTriangle, GraduationCap, TrendingUp } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";

const icons = { Target, Flag, ListChecks, AlertTriangle, GraduationCap, TrendingUp };

const stages = [
  { label: "Career Goal", icon: "Target" },
  { label: "Target Role", icon: "Flag" },
  { label: "Required Skills", icon: "ListChecks" },
  { label: "Skill Gap", icon: "AlertTriangle" },
  { label: "Recommended Training", icon: "GraduationCap" },
  { label: "Career Growth", icon: "TrendingUp" },
];

export default function CareerJourney() {
  return (
    <section id="career-journey" className="bg-paper-alt py-24 md:py-28">
      <div className="container-shell flex flex-col gap-14">
        <SectionHeader
          eyebrow="From Career Ambition to Action"
          title="Know Where You're Going. Know What You Need to Get There."
          description="Career development shouldn't be guesswork. Skill Match connects career pathways, job roles, competencies, skill gaps and training opportunities."
        />

        {/* Desktop / tablet horizontal thread */}
        <div className="relative hidden md:block">
          <div className="absolute left-0 right-0 top-7 h-px bg-line" aria-hidden />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute left-0 right-0 top-7 h-px bg-gradient-to-r from-momentum-500 via-momentum-400 to-readiness-500"
            aria-hidden
          />
          <div className="grid grid-cols-6 gap-4">
            {stages.map((stage, i) => {
              const Icon = icons[stage.icon];
              const isLast = i === stages.length - 1;
              return (
                <motion.div
                  key={stage.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-4 text-center"
                >
                  <span
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 bg-paper-alt ${
                      isLast
                        ? "border-readiness-500 text-readiness-600 bg-readiness-50"
                        : "border-momentum-400 text-momentum-600 bg-white"
                    }`}
                  >
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span className="text-sm font-medium leading-snug text-ink-soft">
                    {stage.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="relative flex flex-col gap-8 pl-2 md:hidden">
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-line" aria-hidden />
          {stages.map((stage, i) => {
            const Icon = icons[stage.icon];
            const isLast = i === stages.length - 1;
            return (
              <motion.div
                key={stage.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative flex items-center gap-4"
              >
                <span
                  className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 bg-paper-alt ${
                    isLast
                      ? "border-readiness-500 text-readiness-600 bg-readiness-50"
                      : "border-momentum-400 text-momentum-600 bg-white"
                  }`}
                >
                  <Icon size={20} strokeWidth={2} />
                </span>
                <span className="text-sm font-medium text-ink-soft">{stage.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

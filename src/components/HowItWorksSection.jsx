import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import SkillProgress from "./ui/SkillProgress";
import PrimaryButton from "./ui/PrimaryButton";
import { dataAnalystPath, dataAnalystSkillGap } from "../data/careers";
import { howItWorksTraining } from "../data/training";

const steps = [
  {
    number: "01",
    title: "Discover Your Direction",
    description: "Explore possible career paths and identify your target role.",
  },
  {
    number: "02",
    title: "Understand Your Skill Gap",
    description: "See exactly which skills you have and which ones stand between you and your goal.",
  },
  {
    number: "03",
    title: "Find the Right Training",
    description: "Get training recommendations matched directly to your skill gaps.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 md:py-28">
      <div className="container-shell flex flex-col gap-14">
        <SectionHeader eyebrow="The Process" title="Your Career Path, Made Clear." align="center" />

        <div className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6 rounded-xl2 border border-line bg-white p-7 shadow-card"
            >
              <span className="num-stat text-sm font-semibold text-momentum-400">{step.number}</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{step.description}</p>
              </div>

              {i === 0 && (
                <div className="mt-2 flex flex-col gap-1.5 rounded-xl bg-paper-alt p-4">
                  {dataAnalystPath.map((role, idx) => (
                    <div key={role} className="flex items-center gap-2.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === dataAnalystPath.length - 1
                            ? "bg-readiness-500"
                            : "bg-momentum-300"
                        }`}
                      />
                      <span
                        className={`text-xs ${
                          idx === dataAnalystPath.length - 1
                            ? "font-semibold text-ink"
                            : "text-ink-soft"
                        }`}
                      >
                        {role}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {i === 1 && (
                <div className="mt-2 flex flex-col gap-3 rounded-xl bg-paper-alt p-4">
                  {dataAnalystSkillGap.map((skill) => (
                    <SkillProgress key={skill.name} {...skill} size="sm" />
                  ))}
                </div>
              )}

              {i === 2 && (
                <div className="mt-2 flex flex-col gap-2.5">
                  {howItWorksTraining.map((t) => (
                    <div
                      key={t.title}
                      className="flex items-center justify-between rounded-xl bg-paper-alt p-3.5"
                    >
                      <span className="text-xs font-medium text-ink">{t.title}</span>
                      <span className="num-stat shrink-0 rounded-full bg-readiness-50 px-2.5 py-1 text-[11px] font-semibold text-readiness-600">
                        {t.match}% Match
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <PrimaryButton>Discover Your Career Path</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

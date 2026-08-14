import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import PrimaryButton from "./ui/PrimaryButton";
import SecondaryButton from "./ui/SecondaryButton";
import SkillProgress from "./ui/SkillProgress";
import { heroCareerPath, heroSkillReadiness } from "../data/careers";

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-momentum-100/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 left-[-8%] h-[360px] w-[360px] rounded-full bg-readiness-50 blur-3xl"
      />

      <div className="container-shell relative grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-6"
        >
          <span className="eyebrow flex items-center gap-1.5">
            <Sparkles size={13} strokeWidth={2.4} />
            Build Skills. Unlock Opportunities.
          </span>

          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl">
            Find the Skills That Move Your Career Forward.
          </h1>

          <p className="max-w-lg text-lg leading-relaxed text-ink-soft">
            Discover where your career can go, understand the skills you need, and find the
            right training to help you get there.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <PrimaryButton>Explore My Career Path</PrimaryButton>
            <SecondaryButton>Discover Training</SecondaryButton>
          </div>

          <a
            href="#for-companies"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-momentum-600 transition-colors hover:text-momentum-700"
          >
            Are you a company? Explore Skill Match for Business
            <ArrowRight size={15} strokeWidth={2.4} />
          </a>

          <p className="mt-2 text-sm text-ink-faint">
            Connecting careers, skills and training in one intelligent ecosystem.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-xl2 border border-line bg-white p-6 shadow-panel"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Career Progression</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-momentum-50 text-momentum-600">
                <TrendingUp size={14} strokeWidth={2.2} />
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
              {heroCareerPath.map((role, i) => (
                <div key={role} className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      i === heroCareerPath.length - 1 ? "bg-readiness-500" : "bg-momentum-300"
                    }`}
                  />
                  <span
                    className={`text-sm ${
                      i === heroCareerPath.length - 1
                        ? "font-semibold text-ink"
                        : "text-ink-soft"
                    }`}
                  >
                    {role}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-paper-alt p-4">
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Skill Readiness
              </span>
              <span className="num-stat text-2xl font-semibold text-momentum-600">
                {heroSkillReadiness.overall}%
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-3.5">
              {heroSkillReadiness.skills.map((skill, i) => (
                <SkillProgress key={skill.name} {...skill} size="sm" delay={i * 0.08} />
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-line p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                Recommended Next Step
              </span>
              <p className="mt-1 text-sm font-semibold text-ink">
                {heroSkillReadiness.nextStep.title}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="rounded-full bg-readiness-50 px-3 py-1 num-stat text-xs font-semibold text-readiness-600">
                  {heroSkillReadiness.nextStep.match}% Match
                </span>
                <button className="text-xs font-semibold text-momentum-600 hover:text-momentum-700">
                  View Training →
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -left-8 -bottom-6 hidden rounded-xl border border-line bg-white px-4 py-3 shadow-card sm:block"
          >
            <span className="text-[11px] font-medium text-ink-faint">Skills Matched</span>
            <p className="num-stat text-lg font-semibold text-readiness-600">+18 this month</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

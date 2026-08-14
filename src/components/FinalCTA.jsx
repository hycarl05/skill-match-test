import { motion } from "framer-motion";
import PrimaryButton from "./ui/PrimaryButton";
import SecondaryButton from "./ui/SecondaryButton";

const links = [
  { label: "For Companies", href: "#for-companies" },
  { label: "For Training Providers", href: "#for-providers" },
  { label: "For Freelance Trainers", href: "#for-trainers" },
];

export default function FinalCTA() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="container-shell relative overflow-hidden rounded-xl2 bg-momentum-500 px-8 py-16 text-center shadow-panel md:px-16 md:py-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-readiness-400/20 blur-3xl"
        />

        <div className="relative flex flex-col items-center gap-6">
          <h2 className="max-w-2xl text-3xl font-semibold leading-[1.12] tracking-tight text-white md:text-[2.75rem]">
            Your Next Opportunity Starts With the Right Skills.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Discover your career direction, understand your skill gaps and find training designed
            to move you forward.
          </p>

          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton className="!bg-white !text-momentum-600 hover:!bg-white/90">
              Start Your Skill Journey
            </PrimaryButton>
            <SecondaryButton tone="light">Explore Career Paths</SecondaryButton>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {link.label} →
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

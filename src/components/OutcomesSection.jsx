import { motion } from "framer-motion";
import { User, Building2, GraduationCap, Presentation } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";

const outcomes = [
  {
    icon: User,
    persona: "Individual",
    title: "Move Forward With Confidence",
    description:
      "Understand your career possibilities and develop the skills needed for your next opportunity.",
  },
  {
    icon: Building2,
    persona: "Company",
    title: "Build a Future-Ready Workforce",
    description: "Make workforce development decisions based on skills data.",
  },
  {
    icon: GraduationCap,
    persona: "Training Provider",
    title: "Reach the Right Demand",
    description:
      "Connect training programs with learners and organisations that actually need those skills.",
  },
  {
    icon: Presentation,
    persona: "Freelance Trainer",
    title: "Grow Your Training Career",
    description: "Showcase your expertise and get discovered for relevant opportunities.",
  },
];

export default function OutcomesSection() {
  return (
    <section className="bg-paper-alt py-24 md:py-28">
      <div className="container-shell flex flex-col gap-12">
        <SectionHeader
          eyebrow="Outcomes"
          title="One Platform. Different Goals. Better Outcomes."
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((outcome, i) => {
            const Icon = outcome.icon;
            return (
              <motion.div
                key={outcome.persona}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-4 rounded-xl2 border border-line bg-white p-6 shadow-card"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-momentum-50 text-momentum-600">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="eyebrow">{outcome.persona}</span>
                <h3 className="text-base font-semibold leading-snug text-ink">{outcome.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{outcome.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

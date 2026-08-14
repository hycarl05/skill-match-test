import { motion } from "framer-motion";
import { GraduationCap, Presentation, Check } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import PrimaryButton from "./ui/PrimaryButton";

const cards = [
  {
    id: "for-providers",
    icon: GraduationCap,
    title: "Reach Organisations That Need Your Training",
    description:
      "Publish training programs and map them directly to skills, job roles and career pathways.",
    benefits: [
      "Showcase training programs",
      "Skill-to-course mapping",
      "Corporate training opportunities",
      "Learner discovery",
      "Training analytics",
    ],
    cta: "Join as Training Provider",
    label: "Training Providers",
  },
  {
    id: "for-trainers",
    icon: Presentation,
    title: "Connect Your Expertise With the Right Audience",
    description:
      "Build your trainer profile, showcase your expertise and get discovered for relevant training opportunities.",
    benefits: [
      "Professional trainer profile",
      "Skills and expertise portfolio",
      "Corporate training opportunities",
      "Training requests",
      "Ratings and reputation",
    ],
    cta: "Join as Freelance Trainer",
    label: "Freelance Trainers",
  },
];

export default function ProviderTrainerSection() {
  return (
    <section className="py-24 md:py-28">
      <div className="container-shell flex flex-col gap-12">
        <SectionHeader eyebrow="Grow With Skill Match" title="Turn Expertise Into Opportunity." />

        <div className="grid gap-6 lg:grid-cols-2">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                id={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-6 rounded-xl2 border border-line bg-white p-8 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-momentum-50 text-momentum-600">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="eyebrow">{card.label}</span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-semibold leading-tight text-ink">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{card.description}</p>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {card.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <Check size={15} strokeWidth={2.5} className="shrink-0 text-readiness-500" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <PrimaryButton className="mt-2 self-start">{card.cta}</PrimaryButton>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

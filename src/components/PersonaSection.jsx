import { User, Building2, GraduationCap, Presentation } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import PersonaCard from "./ui/PersonaCard";

const personas = [
  {
    icon: User,
    title: "Build Your Career",
    description:
      "Discover career paths, understand skill gaps and find training that moves you forward.",
  },
  {
    icon: Building2,
    title: "Develop Your Workforce",
    description: "Understand workforce capabilities and find training for critical skill gaps.",
  },
  {
    icon: GraduationCap,
    title: "Reach the Right Learners",
    description:
      "Connect training programs with individuals and organisations that need those skills.",
  },
  {
    icon: Presentation,
    title: "Turn Expertise Into Opportunity",
    description:
      "Showcase your expertise and connect with relevant training opportunities.",
  },
];

export default function PersonaSection() {
  return (
    <section className="py-24 md:py-28">
      <div className="container-shell flex flex-col gap-12">
        <SectionHeader
          eyebrow="Who It's For"
          title="One Ecosystem for Career & Skills Development"
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona, i) => (
            <PersonaCard key={persona.title} {...persona} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

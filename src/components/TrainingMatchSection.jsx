import { useState, useMemo } from "react";
import SectionHeader from "./ui/SectionHeader";
import TrainingCard from "./ui/TrainingCard";
import { trainingFilters, trainingPrograms } from "../data/training";

export default function TrainingMatchSection() {
  const [activeFilter, setActiveFilter] = useState("All Training");

  const filtered = useMemo(() => {
    if (activeFilter === "All Training") return trainingPrograms;
    return trainingPrograms.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="training-match" className="py-24 md:py-28">
      <div className="container-shell flex flex-col gap-12">
        <SectionHeader
          eyebrow="Training That Makes Sense"
          title="Don't Just Find Training. Find the Right Training."
          description="Instead of browsing hundreds of unrelated courses, Skill Match connects training opportunities directly to the skills required for your career goals."
        />

        <div className="flex flex-wrap gap-2.5">
          {trainingFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                activeFilter === filter
                  ? "border-momentum-500 bg-momentum-500 text-white"
                  : "border-line bg-white text-ink-soft hover:border-momentum-300 hover:text-ink"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((program, i) => (
              <TrainingCard key={program.id} program={program} delay={i * 0.05} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl2 border border-dashed border-line bg-white px-6 py-10 text-center text-sm text-ink-soft">
            No training programs in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}

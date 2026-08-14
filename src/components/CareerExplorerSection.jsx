import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import CareerCard from "./ui/CareerCard";
import PrimaryButton from "./ui/PrimaryButton";
import { careerCategories } from "../data/careers";

export default function CareerExplorerSection() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return careerCategories;
    return careerCategories.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <section id="career-explorer" className="bg-paper-alt py-24 md:py-28">
      <div className="container-shell flex flex-col gap-12">
        <SectionHeader
          eyebrow="Explore Possibilities"
          title="Where Could Your Skills Take You?"
          description="Explore career pathways, understand role requirements and discover the skills that can unlock your next opportunity."
        />

        <div className="relative max-w-xl">
          <Search
            size={18}
            strokeWidth={2}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a career, role or skill..."
            aria-label="Search a career, role or skill"
            className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-5 text-sm text-ink placeholder:text-ink-faint focus-visible:outline-momentum-500"
          />
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((category, i) => (
              <CareerCard key={category.id} {...category} delay={i * 0.05} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl2 border border-dashed border-line bg-white px-6 py-10 text-center text-sm text-ink-soft">
            No career categories match "{query}". Try a different search term.
          </p>
        )}

        <div className="flex justify-center">
          <PrimaryButton>Explore All Career Paths</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

import { Route } from "lucide-react";

const columns = [
  {
    title: "Skill Match",
    links: ["About", "How It Works", "Careers", "Contact"],
  },
  {
    title: "Explore",
    links: ["Career Paths", "Skills", "Training", "Training Providers", "Trainers"],
  },
  {
    title: "For Business",
    links: [
      "Skill Match for Companies",
      "Workforce Skills",
      "Training Solutions",
      "Request Demo",
    ],
  },
  {
    title: "Partners",
    links: ["Training Providers", "Freelance Trainers", "Become a Partner"],
  },
  {
    title: "Support",
    links: ["Help Centre", "Privacy", "Terms", "Accessibility"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-alt pt-16">
      <div className="container-shell grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-6">
        <div className="flex flex-col gap-3 lg:col-span-1">
          <a href="#top" className="flex items-center gap-2 text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-momentum-500 text-white">
              <Route size={16} strokeWidth={2.2} />
            </span>
            <span className="font-display text-base font-semibold tracking-tight">
              Skill Match
            </span>
          </a>
          <p className="text-xs leading-relaxed text-ink-faint">
            Connecting careers, skills and training in one intelligent ecosystem.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
              {col.title}
            </span>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#top"
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line py-6">
        <p className="container-shell text-center text-xs text-ink-faint">
          © 2026 Skill Match. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

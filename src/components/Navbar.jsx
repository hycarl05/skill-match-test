import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Route } from "lucide-react";
import PrimaryButton from "./ui/PrimaryButton";

const navLinks = [
  { label: "Explore Careers", href: "#career-explorer" },
  { label: "Explore Skills", href: "#career-journey" },
  { label: "Find Training", href: "#training-match" },
  { label: "For Companies", href: "#for-companies" },
  { label: "For Providers", href: "#for-providers" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md border-b border-line shadow-sm"
          : "bg-paper/0 border-b border-transparent"
      }`}
    >
      <nav className="container-shell flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-momentum-500 text-white">
            <Route size={18} strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Skill Match</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#log-in"
            className="text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
          >
            Log In
          </a>
          <PrimaryButton icon={false} className="!px-5 !py-2.5">
            Get Started
          </PrimaryButton>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <div className="container-shell flex flex-col gap-1 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-sm font-medium text-ink-soft transition-colors hover:bg-paper-alt hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-3 border-t border-line pt-4">
                <a href="#log-in" className="px-2 text-sm font-semibold text-ink-soft">
                  Log In
                </a>
                <PrimaryButton icon={false} className="w-full">
                  Get Started
                </PrimaryButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

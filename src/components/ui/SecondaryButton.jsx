export default function SecondaryButton({
  children,
  as = "button",
  href,
  onClick,
  className = "",
  type = "button",
  tone = "dark",
}) {
  const toneClasses =
    tone === "light"
      ? "border-white/25 text-white hover:bg-white/10"
      : "border-line text-ink hover:bg-paper-alt hover:border-ink/20";

  const classes = `inline-flex items-center justify-center gap-2 rounded-full border bg-transparent px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${toneClasses} ${className}`;

  if (as === "a") {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

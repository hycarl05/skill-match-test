import { ArrowRight } from "lucide-react";

export default function PrimaryButton({
  children,
  icon = true,
  as = "button",
  href,
  onClick,
  className = "",
  type = "button",
}) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full bg-momentum-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lift transition-all duration-200 hover:bg-momentum-600 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-white ${className}`;

  const content = (
    <>
      {children}
      {icon && (
        <ArrowRight
          size={16}
          strokeWidth={2.5}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (as === "a") {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

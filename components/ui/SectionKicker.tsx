export default function SectionKicker({
  label,
  theme = "light",
}: {
  label: string;
  theme?: "light" | "dark";
}) {
  const themeClasses =
    theme === "dark"
      ? "border-light/15 bg-light/5 text-light/80"
      : "border-primary/10 bg-primary/5 text-primary";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${themeClasses}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {label}
    </span>
  );
}

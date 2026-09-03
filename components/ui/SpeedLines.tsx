export default function SpeedLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 100"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <line x1="0" y1="20" x2="150" y2="0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      <line x1="0" y1="48" x2="180" y2="22" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
      <line x1="0" y1="76" x2="130" y2="50" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
    </svg>
  );
}

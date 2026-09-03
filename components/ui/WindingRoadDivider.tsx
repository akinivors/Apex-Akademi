export default function WindingRoadDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 300"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M -50 250 C 150 250, 200 50, 400 50 S 650 250, 850 150 S 1100 20, 1300 20"
        stroke="currentColor"
        strokeWidth="4"
        strokeDasharray="14 14"
        strokeLinecap="round"
      />
    </svg>
  );
}

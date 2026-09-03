export default function RacingStripeDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #DC2626 0px, #DC2626 20px, #F9FAFB 20px, #F9FAFB 40px)",
      }}
    />
  );
}

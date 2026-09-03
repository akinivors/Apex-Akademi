export default function CheckeredStrip({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundImage:
          "repeating-conic-gradient(#111827 0% 25%, #F9FAFB 0% 50%)",
        backgroundSize: "12px 12px",
      }}
    />
  );
}

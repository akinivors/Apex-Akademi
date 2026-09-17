import Image from "next/image";

export default function MotoWatermark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/apex-icon-watermark.png"
      alt=""
      aria-hidden="true"
      width={576}
      height={311}
      className={`pointer-events-none select-none opacity-[0.12] ${className}`}
    />
  );
}

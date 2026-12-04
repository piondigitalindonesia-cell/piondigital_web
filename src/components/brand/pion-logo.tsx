import Image from "next/image";

type PionLogoProps = {
  className?: string;
  compact?: boolean;
};

export function PionLogo({ className = "", compact = false }: PionLogoProps) {
  return (
    <Image
      src="/Logo-Pion-2.png"
      alt="PionDigital"
      width={944}
      height={315}
      priority
      className={`h-auto ${compact ? "w-[184px]" : "w-[220px]"} ${className}`}
      style={{ height: "auto" }}
    />
  );
}

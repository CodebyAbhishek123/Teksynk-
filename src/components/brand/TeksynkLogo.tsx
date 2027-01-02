import Image from "next/image";
import { cn } from "@/lib/cn";

interface TeksynkLogoProps {
  className?: string;
  inverted?: boolean;
  priority?: boolean;
}

export function TeksynkLogo({
  className,
  inverted = false,
  priority = false,
}: TeksynkLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center select-none shrink-0",
        inverted && "rounded-xl bg-white px-3 py-1.5 shadow-sm",
        className
      )}
    >
      <Image
        src="/images/teksynk-logo.png"
        alt="TEKSYNK — Connect · Automate · Achieve"
        width={635}
        height={107}
        priority={priority}
        className={cn(
          "w-auto object-contain",
          inverted ? "h-8 sm:h-9" : "h-8 sm:h-9 lg:h-10"
        )}
      />
    </span>
  );
}

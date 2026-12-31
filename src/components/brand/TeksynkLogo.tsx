import { cn } from "@/lib/cn";

interface TeksynkLogoProps {
  className?: string;
  inverted?: boolean;
  showWordmark?: boolean;
}

export function TeksynkLogo({
  className,
  inverted = false,
  showWordmark = true,
}: TeksynkLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="9"
          fill={inverted ? "#2563EB" : "#101828"}
        />
        <path
          d="M9 11H23M16 11V22.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="21" r="2.25" fill={inverted ? "#FFFFFF" : "#3B82F6"} />
        <path
          d="M16 17.5L20.5 20.2"
          stroke={inverted ? "#BFDBFE" : "#60A5FA"}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[1.125rem] font-extrabold tracking-[0.04em]",
            inverted ? "text-white" : "text-navy"
          )}
        >
          TEKSYNK
        </span>
      )}
    </span>
  );
}

import { cn } from "@/lib/utils";
import Link from "next/link";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "bg-primary text-primary-foreground inline-flex size-10 items-center justify-center rounded-xl",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M4 8.5 12 4l8 4.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 11v6M10 11v6M14 11v6M18 11v6M3.5 20h17"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link
      href="#home"
      className={cn("flex items-center gap-3 rounded-xl", className)}
      aria-label="ALNAQEEB for Exchange and Transfer, back to top"
    >
      <BrandMark />
      <span className="flex flex-col leading-none">
        <span className="text-foreground text-sm font-extrabold tracking-tight sm:text-base">ALNAQEEB</span>
        <span className="text-muted-foreground mt-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-[11px]">
          Exchange &amp; Transfer
        </span>
      </span>
    </Link>
  );
}

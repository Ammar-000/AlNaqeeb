import { cn } from "@/lib/utils";
import Link from "next/link";

export function AppStoreButton({ className, href = "#app" }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/40 inline-flex h-13 items-center gap-3 rounded-xl px-5 shadow-sm transition-colors focus-visible:ring-3 focus-visible:outline-none",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true" fill="currentColor">
        <path d="M16.06 12.86c.02-2.2 1.79-3.26 1.87-3.31-1.02-1.5-2.6-1.7-3.16-1.72-1.44-.15-2.8.84-3.53.84-.74 0-1.86-.82-3.06-.8-1.57.02-3.02.91-3.83 2.32-1.63 2.84-.42 7.05 1.17 9.36.78 1.13 1.71 2.39 2.93 2.35 1.18-.05 1.62-.76 3.04-.76 1.41 0 1.81.76 3.05.74 1.26-.02 2.07-1.15 2.85-2.28.89-1.3 1.26-2.56 1.28-2.63-.03-.01-2.45-.94-2.48-3.73l-.13-.38ZM14.2 5.9c.64-.78 1.07-1.86.95-2.94-.92.04-2.05.62-2.71 1.39-.59.68-1.11 1.79-.97 2.84 1.03.08 2.09-.52 2.73-1.29Z" />
      </svg>
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium tracking-wide opacity-90">Download on the</span>
        <span className="mt-1 text-base font-semibold">App Store</span>
      </span>
    </Link>
  );
}

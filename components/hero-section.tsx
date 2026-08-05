import { BadgeCheck, ArrowRight } from "lucide-react";
import { AppStoreButton } from "@/components/app-store-button";
import { PhoneMockup } from "@/components/phone-mockup";
import Link from "next/link";

const rates = [
  { pair: "USD / SAR", value: "3.75" },
  { pair: "SAR / YER", value: "412" },
  { pair: "USD / YER", value: "1545" },
];

export function HeroSection() {
  return (
    <section id="home" className="border-border bg-background border-b">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <span className="border-border bg-secondary text-secondary-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold">
            <BadgeCheck className="text-brand size-4" />
            Licensed exchange &amp; transfer company
          </span>

          <h1 className="text-foreground mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Reliable Money Exchange &amp; Secure Money Transfers
          </h1>

          <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            ALNAQEEB FOR EXCHANGE &amp; TRANSFER provides secure, fast, and trusted currency exchange and
            money transfer services for individuals and businesses — in branch and through our mobile
            application.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AppStoreButton />
            <Link
              href="#contact"
              className="border-border bg-background text-foreground hover:bg-secondary inline-flex h-13 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition-colors"
            >
              Contact Us
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <dl className="border-border mt-10 grid grid-cols-3 gap-4 border-t pt-6">
            {rates.map((rate) => (
              <div key={rate.pair}>
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  {rate.pair}
                </dt>
                <dd className="text-foreground mt-1 text-lg font-bold tabular-nums sm:text-xl">
                  {rate.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-muted-foreground mt-3 text-xs">
            Indicative rates shown for reference. Live rates are available in the mobile app.
          </p>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="bg-secondary absolute inset-x-6 top-10 bottom-10 rounded-4xl" />
          <PhoneMockup className="relative" />
        </div>
      </div>
    </section>
  );
}

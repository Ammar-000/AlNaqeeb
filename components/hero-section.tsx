import { BadgeCheck, ArrowRight } from 'lucide-react'
import { AppStoreButton } from '@/components/app-store-button'
import { PhoneMockup } from '@/components/phone-mockup'

const rates = [
  { pair: "USD / SAR", value: "3.75" },
  { pair: "SAR / YER", value: "412" },
  { pair: "USD / YER", value: "1545" },
];

export function HeroSection() {
  return (
    <section id="home" className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">
            <BadgeCheck className="size-4 text-brand" />
            Licensed exchange &amp; transfer company
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            Reliable Money Exchange &amp; Secure Money Transfers
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            ALNAQEEB FOR EXCHANGE &amp; TRANSFER provides secure, fast, and trusted currency
            exchange and money transfer services for individuals and businesses — in branch and
            through our mobile application.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AppStoreButton />
            <a
              href="#contact"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Contact Us
              <ArrowRight className="size-4" />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {rates.map((rate) => (
              <div key={rate.pair}>
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {rate.pair}
                </dt>
                <dd className="mt-1 text-lg font-bold text-foreground tabular-nums sm:text-xl">
                  {rate.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">
            Indicative rates shown for reference. Live rates are available in the mobile app.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-6 top-10 bottom-10 rounded-4xl bg-secondary"
          />
          <PhoneMockup className="relative" />
        </div>
      </div>
    </section>
  )
}

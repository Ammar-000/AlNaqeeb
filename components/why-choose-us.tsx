import { Banknote, Headphones, ShieldCheck, Zap } from 'lucide-react'

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Trusted & Secure',
    text: 'Licensed operations, encrypted systems, and full AML compliance protect every transaction.',
  },
  {
    icon: Zap,
    title: 'Fast Transactions',
    text: 'Domestic transfers in minutes and same-day processing for most international corridors.',
  },
  {
    icon: Banknote,
    title: 'Competitive Exchange Rates',
    text: 'Transparent pricing updated throughout the day with no hidden margins or surprise fees.',
  },
  {
    icon: Headphones,
    title: 'Excellent Customer Support',
    text: 'A dedicated team ready to assist you in branch, over the phone, or by email.',
  },
]

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="border-b border-border bg-secondary"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
            Why Choose Us
          </p>
          <h2
            id="why-choose-us-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl"
          >
            Built for confidence at every step
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <reason.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-card-foreground">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

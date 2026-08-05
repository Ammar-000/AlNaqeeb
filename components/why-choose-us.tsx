import { Banknote, Headphones, ShieldCheck, Zap } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trusted & Secure",
    text: "Licensed operations, encrypted systems, and full AML compliance protect every transaction.",
  },
  {
    icon: Zap,
    title: "Fast Transactions",
    text: "Domestic transfers in minutes and same-day processing for most international corridors.",
  },
  {
    icon: Banknote,
    title: "Competitive Exchange Rates",
    text: "Transparent pricing updated throughout the day with no hidden margins or surprise fees.",
  },
  {
    icon: Headphones,
    title: "Excellent Customer Support",
    text: "A dedicated team ready to assist you in branch, over the phone, or by email.",
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-us-heading" className="border-border bg-secondary border-b">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-brand text-xs font-semibold tracking-[0.14em] uppercase">Why Choose Us</p>
          <h2
            id="why-choose-us-heading"
            className="text-foreground mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Built for confidence at every step
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="border-border bg-card rounded-2xl border p-6 shadow-sm">
              <span className="bg-primary text-primary-foreground inline-flex size-11 items-center justify-center rounded-xl">
                <reason.icon className="size-5" />
              </span>
              <h3 className="text-card-foreground mt-5 text-base font-semibold">{reason.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

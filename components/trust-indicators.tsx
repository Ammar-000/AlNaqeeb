import { Headphones, ShieldCheck, Users, Zap } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Secure Transactions", text: "Bank-grade protection on every order" },
  { icon: Zap, title: "Fast Processing", text: "Most transfers processed within minutes" },
  { icon: Users, title: "Trusted Service", text: "Thousands of customers served annually" },
  { icon: Headphones, title: "Professional Support", text: "Guidance from experienced staff" },
];

export function TrustIndicators() {
  return (
    <section aria-label="Why customers trust us" className="border-border bg-secondary border-b">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((item) => (
          <div
            key={item.title}
            className="border-border bg-card flex items-start gap-3 rounded-2xl border p-5"
          >
            <span className="bg-brand-soft text-brand inline-flex size-10 shrink-0 items-center justify-center rounded-xl">
              <item.icon className="size-5" />
            </span>
            <div>
              <p className="text-card-foreground text-sm font-semibold">{item.title}</p>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

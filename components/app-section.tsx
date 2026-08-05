import { Fingerprint, LayoutDashboard, Send, Smartphone, TrendingUp } from 'lucide-react'
import { AppStoreButton } from '@/components/app-store-button'
import { PhoneMockup } from '@/components/phone-mockup'

const features = [
  {
    icon: LayoutDashboard,
    title: 'Easy account management',
    text: 'View balances, beneficiaries, and documents in one place.',
  },
  {
    icon: Send,
    title: 'Track transfers',
    text: 'Follow every transfer from submission to delivery.',
  },
  {
    icon: TrendingUp,
    title: 'Real-time exchange rates',
    text: 'See live rates before you confirm any order.',
  },
  {
    icon: Fingerprint,
    title: 'Secure authentication',
    text: 'Face ID, Touch ID, and one-time passcodes.',
  },
  {
    icon: Smartphone,
    title: 'Simple, intuitive interface',
    text: 'Complete a transfer in just a few taps.',
  },
]

export function AppSection() {
  return (
    <section id="app" className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="order-2 lg:order-1">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-8 bottom-8 rounded-4xl bg-brand-soft"
            />
            <PhoneMockup className="relative" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">Mobile App</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            The ALNAQEEB app for iPhone
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground">
            Exchange currency, send money, and monitor your transfers from anywhere. Our iOS
            application brings the full branch experience to your pocket.
          </p>

          <ul className="mt-8 grid gap-4">
            {features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <feature.icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{feature.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {feature.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <AppStoreButton href="https://www.apple.com/app-store/" />
            <p className="mt-3 text-xs text-muted-foreground">
              Requires iOS 15 or later. Available for iPhone and iPad.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

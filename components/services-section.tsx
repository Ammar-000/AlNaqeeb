import { ArrowLeftRight, Globe, Headphones, Lock, Send, Smartphone } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const services = [
  {
    icon: ArrowLeftRight,
    title: 'Currency Exchange',
    description:
      'Buy and sell major and regional currencies at competitive, transparent rates with no hidden fees.',
  },
  {
    icon: Send,
    title: 'Domestic Money Transfers',
    description:
      'Send funds to any local bank account or beneficiary quickly, with instant confirmation receipts.',
  },
  {
    icon: Globe,
    title: 'International Money Transfers',
    description:
      'Transfer money worldwide through our trusted network of correspondent banks and partners.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Banking Services',
    description:
      'Manage beneficiaries, review history, and initiate transfers from our iOS application anytime.',
  },
  {
    icon: Lock,
    title: 'Secure Financial Transactions',
    description:
      'Every transaction is encrypted, monitored, and fully compliant with AML and KYC regulations.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description:
      'Speak with a specialist in branch, by phone, or by email for help with any transaction.',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            Complete exchange and transfer solutions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground">
            From everyday currency exchange to cross-border transfers, our services are built around
            accuracy, speed, and full regulatory compliance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="rounded-2xl shadow-sm ring-border transition-shadow [--card-spacing:--spacing(6)] hover:shadow-md"
            >
              <CardHeader>
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/8 text-primary">
                  <service.icon className="size-5" />
                </span>
                <CardTitle className="mt-4 text-lg">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

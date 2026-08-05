import { CircleCheck } from 'lucide-react'

const points = [
  'Fully licensed and regulated exchange operations',
  'Transparent pricing with clearly disclosed fees',
  'Trained staff and documented compliance procedures',
  'Long-standing relationships with banking partners',
]

const stats = [
  { value: '15+', label: 'Years of experience' },
  { value: '40+', label: 'Currencies handled' },
  { value: '99.9%', label: 'Transfer success rate' },
]

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">About Us</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            A trusted name in exchange and transfer
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-pretty text-muted-foreground">
            <p>
              ALNAQEEB FOR EXCHANGE &amp; TRANSFER is a licensed money exchange company built on
              reliability, transparency, and customer satisfaction. We help individuals, families,
              and businesses move and exchange money with complete confidence.
            </p>
            <p>
              Every transaction is handled by trained specialists and protected by strict security
              and compliance standards, so you always know exactly what you pay and when your funds
              will arrive.
            </p>
          </div>

          <ul className="mt-8 grid gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-5 sm:grid-cols-2 lg:mt-14">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:first:col-span-2"
            >
              <p className="text-4xl font-extrabold tracking-tight text-primary tabular-nums">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
          <div className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm">
            <p className="text-sm leading-relaxed font-medium">
              &ldquo;Our commitment is simple: accurate rates, secure transfers, and service you can
              depend on.&rdquo;
            </p>
            <p className="mt-4 text-xs tracking-wide text-primary-foreground/80 uppercase">
              ALNAQEEB Management
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

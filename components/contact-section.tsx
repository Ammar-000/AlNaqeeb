import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import contactInfo from "@/public/data/contact-info";
import Link from "next/link";

const details = [
  {
    icon: Phone,
    label: "Phone",
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: MapPin,
    label: "Office address",
    value: contactInfo.address,
  },
  {
    icon: Clock,
    label: "Business hours",
    value: contactInfo.businessHours,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-brand text-xs font-semibold tracking-[0.14em] uppercase">Contact</p>
          <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Talk to our team
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty">
            Visit our branch or send us a message and one of our specialists will respond during business
            hours.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="grid content-start gap-5">
            <ul className="grid gap-4 sm:grid-cols-2">
              {details.map((detail) => (
                <li key={detail.label} className="border-border bg-card rounded-2xl border p-5 shadow-sm">
                  <span className="bg-brand-soft text-brand inline-flex size-10 items-center justify-center rounded-xl">
                    <detail.icon className="size-5" />
                  </span>
                  <p className="text-muted-foreground mt-4 text-xs font-semibold tracking-wide uppercase">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <Link
                      href={detail.href}
                      className="text-card-foreground hover:text-primary mt-1 block text-sm font-semibold"
                    >
                      {detail.value}
                    </Link>
                  ) : (
                    <p className="text-card-foreground mt-1 text-sm leading-relaxed font-semibold">
                      {detail.value}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="border-border bg-secondary overflow-hidden rounded-2xl border">
              <Image
                src="/images/office-map.png"
                alt="Map showing the ALNAQEEB branch location on King Fahd Road, Riyadh"
                width={1200}
                height={675}
                className="h-56 w-full object-cover"
              />
              <div className="border-border bg-card flex items-center justify-between gap-3 border-t px-5 py-4">
                <p className="text-card-foreground text-sm font-medium">{contactInfo.address}</p>
                <span className="text-primary text-xs font-semibold">View directions</span>
              </div>
            </div>
          </div>

          <div className="border-border bg-card rounded-2xl border p-6 shadow-sm sm:p-8">
            <h3 className="text-card-foreground text-lg font-semibold">Send us a message</h3>
            <p className="text-muted-foreground mt-1 mb-6 text-sm">
              We typically reply within one business day.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

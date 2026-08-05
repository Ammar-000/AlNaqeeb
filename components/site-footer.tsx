import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/brand-logo";
import contactInfo from "@/public/data/contact-info";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Mobile App", href: "#app" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "Facebook",
    href: "#",
    path: "M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.8.2-1.4 1.5-1.4H16.5V5.1C16.2 5.1 15.2 5 14.1 5c-2.3 0-3.9 1.4-3.9 4v2H7.8v3h2.4v7h3.3Z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 7.4A4.6 4.6 0 1 0 16.6 12A4.6 4.6 0 0 0 12 7.4Zm0 7.6A3 3 0 1 1 15 12a3 3 0 0 1-3 3Zm5.9-7.8a1.07 1.07 0 1 1-1.07-1.07A1.07 1.07 0 0 1 17.9 7.2ZM16.2 3.2H7.8A4.6 4.6 0 0 0 3.2 7.8v8.4A4.6 4.6 0 0 0 7.8 20.8h8.4a4.6 4.6 0 0 0 4.6-4.6V7.8a4.6 4.6 0 0 0-4.6-4.6Zm3 13a3 3 0 0 1-3 3H7.8a3 3 0 0 1-3-3V7.8a3 3 0 0 1 3-3h8.4a3 3 0 0 1 3 3Z",
  },
  {
    label: "X",
    href: "#",
    path: "M17.3 4h2.9l-6.3 7.2L21 20h-5.5l-4-5.2L6.7 20H3.8l6.6-7.6L3.4 4H9l3.7 4.9L17.3 4Zm-1 14.2h1.6L7.8 5.7H6.1l10.2 12.5Z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M6.9 8.6H4V20h2.9V8.6ZM5.4 4a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 5.4 4ZM20 13.6c0-3-1.6-4.4-3.8-4.4a3.3 3.3 0 0 0-3 1.6V8.6H10.4V20h2.9v-6c0-1.4.6-2.3 1.9-2.3s1.9.9 1.9 2.3v6H20Z",
  },
];

export function SiteFooter() {
  return (
    <footer className="border-border bg-secondary border-t">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <BrandMark />
              <div className="leading-none">
                <p className="text-foreground text-base font-extrabold tracking-tight">ALNAQEEB</p>
                <p className="text-muted-foreground mt-1 text-[11px] font-semibold tracking-[0.14em] uppercase">
                  For Exchange &amp; Transfer
                </p>
              </div>
            </div>
            <p className="text-muted-foreground mt-5 max-w-md text-sm leading-relaxed">
              A licensed money exchange and transfer company delivering secure, transparent, and reliable
              financial services to individuals and businesses.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={`ALNAQEEB on ${social.label}`}
                  className="border-border bg-card text-muted-foreground hover:text-primary inline-flex size-10 items-center justify-center rounded-xl border transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="text-foreground text-sm font-semibold">Quick Links</h2>
            <ul className="mt-4 grid gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-foreground text-sm font-semibold">Contact</h2>
            <ul className="text-muted-foreground mt-4 grid gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="text-brand mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <Link href={`tel:${contactInfo.phone}`} className="hover:text-primary">
                  {contactInfo.phone}
                </Link>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="text-brand mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <Link href={`mailto:${contactInfo.email}`} className="hover:text-primary">
                  {contactInfo.email}
                </Link>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="text-brand mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed">{contactInfo.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="text-brand mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed">{contactInfo.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-border mt-12 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-xs">
            {`© ${new Date().getFullYear()} ALNAQEEB FOR EXCHANGE & TRANSFER. All rights reserved.`}
          </p>
          <div className="flex items-center gap-5">
            <Link href="#" className="text-muted-foreground hover:text-primary text-xs">
              Privacy Policy
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-xs">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

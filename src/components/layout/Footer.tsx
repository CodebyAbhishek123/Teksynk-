import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { TeksynkLogo } from "@/components/brand/TeksynkLogo";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand & verified contact summary */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex rounded-lg">
              <TeksynkLogo inverted />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.description}
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 text-slate-300 transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2.5 text-slate-300 transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                {SITE_CONFIG.phone}
              </a>
              <p className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{SITE_CONFIG.address.formatted}</span>
              </p>
              <p className="flex items-center gap-2.5 text-slate-400">
                <Clock className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{SITE_CONFIG.hours}</span>
              </p>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Company
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {FOOTER_COLUMNS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Services
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {FOOTER_COLUMNS.services.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Products & Connect
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {FOOTER_COLUMNS.products.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-slate-400 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
                <li>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                  >
                    WhatsApp Business
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://teksynk.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                  >
                    teksynk.com
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Digital experiences, custom software &amp; connected business systems.</p>
        </div>
      </div>
    </footer>
  );
}

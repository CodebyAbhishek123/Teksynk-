import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[72vh] items-center justify-center bg-secondary/60 px-6 py-24">
      <div className="max-w-xl rounded-3xl border border-border bg-white p-10 text-center shadow-[0_20px_60px_-30px_rgba(16,24,40,0.12)] sm:p-14">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-body">
          The page you are looking for may have been moved or does not exist. Explore our services, products, or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-soft"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-secondary"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

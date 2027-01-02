"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { TeksynkLogo } from "@/components/brand/TeksynkLogo";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "border-b border-border/90 bg-white/88 backdrop-blur-xl shadow-[0_6px_30px_-20px_rgba(16,24,40,0.18)]"
            : "border-b border-transparent bg-white/75 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            aria-label="TEKSYNK Home"
            className="rounded-lg focus-visible:outline-offset-4"
          >
            <TeksynkLogo priority />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);

              if (item.href === "/products") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <Link
                      href="/products"
                      prefetch
                      aria-expanded={productsOpen}
                      className={cn(
                        "relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                        active ? "text-navy" : "text-body hover:text-navy"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-secondary border border-border/80"
                        />
                      )}
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          productsOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </Link>

                    <AnimatePresence>
                      {productsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: TEKSYNK_EASE }}
                          className="absolute left-1/2 top-full w-[290px] -translate-x-1/2 pt-2.5"
                        >
                          <div className="rounded-2xl border border-border bg-white p-2 shadow-[0_24px_60px_-22px_rgba(16,24,40,0.22)]">
                            {SITE_CONFIG.ecosystem.map((product) => {
                              const current = pathname === product.href;
                              return (
                                <Link
                                  key={product.href}
                                  href={product.href}
                                  prefetch
                                  onClick={() => setProductsOpen(false)}
                                  className={cn(
                                    "block rounded-xl px-4 py-3 transition-colors",
                                    current
                                      ? "bg-secondary"
                                      : "hover:bg-secondary/75"
                                  )}
                                >
                                  <p className="font-display text-sm font-bold text-navy">
                                    {product.label}
                                  </p>
                                  <p className="mt-0.5 text-xs text-body">
                                    {product.tagline}
                                  </p>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                    active ? "text-navy" : "text-body hover:text-navy"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-secondary border border-border/80"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-primary hover:shadow-[0_8px_22px_-8px_rgba(37,99,235,0.55)]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-navy transition hover:bg-secondary lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-navy/25 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: TEKSYNK_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col justify-between overflow-y-auto bg-white px-6 pb-8 pt-24 shadow-2xl"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                          active
                            ? "bg-secondary text-primary border border-border"
                            : "text-navy hover:bg-secondary"
                        )}
                      >
                        {item.label}
                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4 transition-opacity",
                            active ? "opacity-100 text-primary" : "opacity-35"
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                      {item.href === "/products" && (
                        <div className="ml-3 mt-1 mb-2 space-y-1 border-l border-border pl-3">
                          {SITE_CONFIG.ecosystem.map((product) => (
                            <Link
                              key={product.href}
                              href={product.href}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 hover:bg-secondary"
                            >
                              <p className="text-sm font-semibold text-navy">
                                {product.label}
                              </p>
                              <p className="text-xs text-muted">{product.tagline}</p>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                <Link
                  href="/process"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                    isActive("/process")
                      ? "bg-secondary text-primary border border-border"
                      : "text-navy hover:bg-secondary"
                  )}
                >
                  Our Process
                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 transition-opacity",
                      isActive("/process") ? "opacity-100 text-primary" : "opacity-35"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="mt-6 border-t border-border pt-6">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-hover"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-4 text-center text-xs text-muted">
                  info@teksynk.com · +91 70167 86959
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export const SITE_CONFIG = {
  name: "TEKSYNK",
  legalName: "Teksynk",
  tagline: "Technology that moves your business forward.",
  description:
    "We build digital experiences, intelligent software and connected business systems that help businesses simplify operations, automate workflows and grow.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://teksynk.com",
  email: "info@teksynk.com",
  phone: "+91 70167 86959",
  phoneHref: "tel:+917016786959",
  whatsappHref: "https://wa.me/917016786959",
  hours: "Monday – Saturday, 10:00 AM – 6:00 PM IST",
  address: {
    line1: "C-902, Akshar Greens",
    city: "Silvassa",
    region: "Dadra & Nagar Haveli",
    country: "India",
    formatted: "C-902, Akshar Greens, Silvassa, Dadra & Nagar Haveli, India",
  },
  ecosystem: [
    { label: "Teksynk CRM", tagline: "Complete sales automation", href: "/products/teksynk-crm" },
    { label: "Teksynk HRMS", tagline: "People & payroll, simplified", href: "/products/teksynk-hrms" },
    { label: "TekChat", tagline: "WhatsApp Business automation", href: "/products/tekchat" },
    { label: "TekMeet", tagline: "Meetings, made simple", href: "/products/tekmeet" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_COLUMNS = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Solutions", href: "/solutions" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Website Development", href: "/services#website-development" },
    { label: "E-commerce", href: "/services#e-commerce" },
    { label: "Custom Software", href: "/services#custom-software" },
    { label: "CRM Solutions", href: "/services#crm-solutions" },
    { label: "Business Automation", href: "/services#business-automation" },
    { label: "AI Solutions", href: "/services#ai-solutions" },
  ],
  products: [
    { label: "All Products", href: "/products" },
    { label: "Teksynk CRM", href: "/products/teksynk-crm" },
    { label: "Teksynk HRMS", href: "/products/teksynk-hrms" },
    { label: "TekChat", href: "/products/tekchat" },
    { label: "TekMeet", href: "/products/tekmeet" },
  ],
} as const;

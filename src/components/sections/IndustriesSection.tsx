import {
  Building2,
  Factory,
  GraduationCap,
  Stethoscope,
  Store,
  Truck,
} from "lucide-react";
import { INDUSTRIES } from "@/data/solutions";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

const ICON_MAP = {
  Store,
  Factory,
  Stethoscope,
  GraduationCap,
  Building2,
  Truck,
};

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="border-y border-border bg-secondary/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Industries"
          title="Practical digital systems built for diverse sectors."
          description="Every industry manages inquiries, operations, and customers differently. We tailor websites, CRM workflows, and automation to fit your real environment."
          align="center"
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => {
            const Icon = ICON_MAP[industry.icon];
            return (
              <StaggerItem key={industry.id}>
                <article className="group flex h-full flex-col rounded-3xl border border-border bg-white p-7 transition-all duration-300 hover:border-border-strong hover:shadow-[0_22px_50px_-30px_rgba(16,24,40,0.16)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-navy">
                    {industry.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.68] text-body">
                    {industry.summary}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {industry.useCases.map((uc) => (
                        <span
                          key={uc}
                          className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-navy/85"
                        >
                          {uc}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

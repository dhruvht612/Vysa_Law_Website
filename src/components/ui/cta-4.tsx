// Watermelon UI cta-4 (npx shadcn add https://registry.watermelon.sh/r/cta-4.json), with Vyas Law content.
// Kept: the tinted rounded panel with its two blurred shapes, heading with an accent, subtitle and pill button on the
// left, and the phone mock-up on the right that rises when the panel is hovered (or focused). Changed: the phone showed
// made-up metrics and activity; it now shows what happens after someone gets in touch, and the office's real hours,
// languages and address from src/data/firm.ts. The button is a link to the consultation page.
import React from "react";
import { Button } from "@/components/ui/button";
import { A } from "@/lib/router";
import { firm } from "@/data/firm";
import {
  FaRegEdit,
  FaReply,
  FaRegHandshake,
  FaClock,
  FaLanguage,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

export interface StepItem {
  id: string;
  label: string;
  value: string;
  icon: React.ElementType;
}

export interface FactItem {
  id: string;
  title: string;
  detail: string;
  icon: React.ElementType;
}

export interface ConsultationCtaProps {
  title: React.ReactNode;
  accentWord?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

const steps: StepItem[] = [
  { id: "tell", label: "Step 1", value: "Tell us briefly", icon: FaRegEdit },
  { id: "hear", label: "Step 2", value: "Hear back", icon: FaReply },
  { id: "meet", label: "Step 3", value: "Meet", icon: FaRegHandshake },
  { id: "call", label: "Or call", value: firm.phone, icon: FaPhoneAlt },
];

const facts: FactItem[] = [
  { id: "hours", title: firm.hours.weekdays, detail: firm.hours.weekend, icon: FaClock },
  { id: "lang", title: "English, Gujarati, Hindi", detail: "In person, by phone or by video", icon: FaLanguage },
  { id: "where", title: firm.address.street, detail: `${firm.address.city}, Ontario`, icon: FaMapMarkerAlt },
];

export const ConsultationCta: React.FC<ConsultationCtaProps> = ({
  title,
  accentWord,
  subtitle,
  ctaLabel = "Book a consultation",
  ctaTo = "/consultation",
}) => {
  return (
    <section aria-label="Contact" className="bg-background w-full px-4 py-16">
      <div className="group border-border bg-primary/5 relative isolate mx-auto flex h-auto min-h-[400px] max-w-[370px] items-center justify-center overflow-hidden rounded-3xl border px-4 pt-12 sm:max-w-2xl sm:px-6 md:max-w-5xl lg:h-[450px] lg:px-8 lg:pt-0">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-[max(-7rem,calc(50%-52rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
        >
          <div
            style={{
              clipPath:
                "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
            }}
            className="from-primary to-primary/60 aspect-577/310 w-xl bg-linear-to-r opacity-30"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute top-1/2 left-[max(45rem,calc(50%+8rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
        >
          <div
            style={{
              clipPath:
                "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
            }}
            className="from-primary to-primary/60 aspect-[577/310] w-[36rem] bg-gradient-to-r opacity-30"
          />
        </div>

        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
            <h2 className="text-foreground m-0 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              {title}{accentWord && <> <span className="text-primary">{accentWord}</span></>}
            </h2>
            {subtitle && (
              <p className="text-muted-foreground m-0 max-w-md text-sm leading-relaxed sm:text-base">
                {subtitle}
              </p>
            )}
            <div className="mt-1">
              <Button asChild className="h-10 rounded-full px-6 text-sm font-semibold no-underline">
                <A to={ctaTo}>{ctaLabel}</A>
              </Button>
            </div>
          </div>

          <div className="flex translate-y-[10%] justify-center transition-transform duration-500 ease-out group-focus-within:translate-y-[5%] group-hover:translate-y-[5%] lg:translate-y-[35%] lg:justify-end lg:group-focus-within:translate-y-[10%] lg:group-hover:translate-y-[10%]">
            <div className="relative mx-auto w-full max-w-[320px]">
              <div className="border-border bg-background relative overflow-hidden rounded-[2.5rem] border-[8px] border-zinc-800 shadow-2xl">
                <div aria-hidden="true" className="bg-border absolute top-2 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-zinc-800" />

                <div className="relative h-[480px] overflow-y-auto px-4 pt-12 pb-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-foreground m-0 mb-3 text-sm font-semibold">What happens next</h3>
                      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0">
                        {steps.map((step) => {
                          const Icon = step.icon;
                          return (
                            <li
                              key={step.id}
                              className="bg-muted/50 border-border/50 hover:bg-muted rounded-2xl border p-3.5 transition-colors"
                            >
                              <div className="mb-3 flex items-center gap-2">
                                <div className="bg-primary/10 text-primary flex h-8 w-8 items-center justify-center rounded-full">
                                  <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                                </div>
                                <span className="text-muted-foreground text-xs font-medium">
                                  {step.label}
                                </span>
                              </div>

                              <div className="tnum text-foreground text-[0.9375rem] leading-tight font-bold">
                                {step.value}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-foreground m-0 text-sm font-semibold">
                          The office
                        </h3>
                        <Button
                          asChild
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-foreground h-auto px-0 text-xs font-medium no-underline"
                        >
                          <A to="/contact">Directions</A>
                        </Button>
                      </div>

                      <ul className="m-0 list-none space-y-3 p-0">
                        {facts.map((fact) => {
                          const Icon = fact.icon;
                          return (
                            <li
                              key={fact.id}
                              className="border-border/50 bg-background flex items-center justify-between rounded-xl border p-3 shadow-sm"
                            >
                              <div className="flex items-center gap-3">
                                <div className="bg-secondary flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                                  <Icon aria-hidden="true" className="text-secondary-foreground h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-foreground m-0 text-sm font-medium">
                                    {fact.title}
                                  </p>
                                  <p className="text-muted-foreground m-0 text-xs">
                                    {fact.detail}
                                  </p>
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>

                <div aria-hidden="true" className="bg-muted-foreground/20 absolute bottom-2 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const t = useTranslations("howItWorks");
  const steps = t.raw("steps") as { step: string; title: string; desc: string }[];

  return (
    <section id="how-it-works" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t("badge")}
          </span>
          <h2 className="text-4xl font-bold text-primary mb-4">{t("title")}</h2>
          <p className="text-muted text-lg">{t("subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector lines */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-secondary/30 via-secondary/60 to-secondary/30" />

          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              {/* Step number */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white font-black text-xl mb-6 shadow-lg shadow-primary/20 relative z-10">
                {step.step}
              </div>

              {/* Arrow between steps */}
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute top-4 -right-4 w-8 h-8 text-secondary/40 z-20" />
              )}

              <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

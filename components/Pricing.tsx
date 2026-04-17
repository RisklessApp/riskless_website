"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Check, Zap } from "lucide-react";

type Plan = {
  name: string;
  price: string;
  priceAnnual: string;
  desc: string;
  features: string[];
  popular?: boolean;
};

export default function Pricing() {
  const t = useTranslations("pricing");
  const plans = t.raw("plans") as Plan[];
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t("badge")}
          </span>
          <h2 className="text-4xl font-bold text-primary mb-4">{t("title")}</h2>
          <p className="text-muted text-lg mb-8">{t("subtitle")}</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                !annual ? "bg-primary text-white shadow-sm" : "text-slate-500"
              }`}
            >
              {t("monthly")}
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                annual ? "bg-primary text-white shadow-sm" : "text-slate-500"
              }`}
            >
              {t("annual")}
              <span className="bg-secondary/20 text-secondary text-xs font-bold px-2 py-0.5 rounded-full">
                {t("annualSave")}
              </span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col transition-all ${
                plan.popular
                  ? "bg-primary text-white shadow-2xl shadow-primary/20 scale-105"
                  : "bg-white border border-slate-200 hover:border-secondary/30 hover:shadow-lg"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-secondary text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {t("popular")}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-lg font-bold mb-1 ${
                    plan.popular ? "text-white" : "text-primary"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${
                    plan.popular ? "text-white/70" : "text-muted"
                  }`}
                >
                  {plan.desc}
                </p>
              </div>

              <div className="mb-6">
                {plan.price === "Custom" || plan.price === "Sur mesure" ? (
                  <p
                    className={`text-3xl font-black ${
                      plan.popular ? "text-white" : "text-primary"
                    }`}
                  >
                    {plan.price}
                  </p>
                ) : (
                  <div className="flex items-end gap-1">
                    <span
                      className={`text-4xl font-black ${
                        plan.popular ? "text-white" : "text-primary"
                      }`}
                    >
                      €{annual ? plan.priceAnnual : plan.price}
                    </span>
                    <span
                      className={`text-sm mb-1.5 ${
                        plan.popular ? "text-white/60" : "text-muted"
                      }`}
                    >
                      /mo
                    </span>
                  </div>
                )}
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        plan.popular ? "text-secondary" : "text-secondary"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-white/80" : "text-slate-700"
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center font-semibold py-3 rounded-xl transition-all text-sm ${
                  plan.popular
                    ? "bg-secondary hover:bg-secondary-dark text-white"
                    : plan.name === "Enterprise" || plan.name === "Enterprise"
                    ? "border-2 border-primary text-primary hover:bg-primary hover:text-white"
                    : "bg-primary text-white hover:bg-primary-dark"
                }`}
              >
                {plan.price === "Custom" || plan.price === "Sur mesure"
                  ? t("ctaContact")
                  : t("ctaStart")}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

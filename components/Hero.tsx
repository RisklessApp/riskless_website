"use client";

import { useTranslations } from "next-intl";
import { ArrowRight, Download, CheckCircle2, TrendingDown, AlertTriangle, Shield, Mail } from "lucide-react";
import { APP_URL, DEMO_DOWNLOAD_URL } from "@/lib/site";

export default function Hero() {
  const t = useTranslations("hero");

  const trust = t.raw("trust") as string[];

  // Démo en ligne si l'application est publiée, sinon la démo Windows en premier.
  const primary = APP_URL
    ? { href: APP_URL, label: t("ctaOnline"), Icon: ArrowRight }
    : { href: DEMO_DOWNLOAD_URL, label: t("ctaDownload"), Icon: Download };
  const secondary = APP_URL
    ? { href: DEMO_DOWNLOAD_URL, label: t("ctaDownload"), Icon: Download }
    : { href: "#contact", label: t("ctaContact"), Icon: Mail };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
              <Shield className="w-3.5 h-3.5 text-secondary" />
              <span className="text-white/90 text-sm font-medium">{t("badge")}</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6 animate-fade-up">
              {t("title")}{" "}
              <span className="text-secondary relative">
                {t("titleHighlight")}
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 9C50 3 150 3 299 9"
                    stroke="#00B4D8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl animate-fade-up delay-100">
              {t("subtitle")}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-4 animate-fade-up delay-200">
              <a
                href={primary.href}
                className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white font-semibold px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-secondary/30 hover:-translate-y-0.5"
              >
                {primary.label}
                <primary.Icon className="w-4 h-4" />
              </a>
              <a
                href={secondary.href}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all"
              >
                <secondary.Icon className="w-4 h-4" />
                {secondary.label}
              </a>
            </div>
            <p className="text-white/50 text-sm mb-10 animate-fade-up delay-200">
              {t("demoNote")}
            </p>

            {/* Trust chips */}
            <div className="flex flex-wrap gap-3 animate-fade-up delay-300">
              {trust.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-1.5 text-white/60 text-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-secondary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right: app mockup */}
          <div className="hidden lg:block animate-fade-up delay-200">
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
                {/* Fake header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-white/50 text-xs font-medium uppercase tracking-wider">Dashboard HSE</p>
                    <p className="text-white text-lg font-bold">Vue d&apos;ensemble</p>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>

                {/* KPI row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "Incidents", value: "24", color: "bg-danger/20 text-red-300", icon: AlertTriangle },
                    { label: "TF", value: "3.2", color: "bg-warning/20 text-orange-300", icon: TrendingDown },
                    { label: "Jours sans AT", value: "127", color: "bg-success/20 text-green-300", icon: Shield },
                  ].map((kpi) => (
                    <div key={kpi.label} className={`${kpi.color} rounded-xl p-3`}>
                      <kpi.icon className="w-4 h-4 mb-2 opacity-80" />
                      <p className="text-xl font-bold">{kpi.value}</p>
                      <p className="text-xs opacity-70">{kpi.label}</p>
                    </div>
                  ))}
                </div>

                {/* Fake chart bars */}
                <div className="mb-4">
                  <p className="text-white/50 text-xs font-medium mb-3 uppercase tracking-wider">Évolution mensuelle</p>
                  <div className="flex items-end gap-2 h-20">
                    {[40, 65, 30, 80, 55, 45, 70, 35, 60, 50, 75, 45].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm transition-all"
                        style={{
                          height: `${h}%`,
                          backgroundColor: i === 11 ? "#00B4D8" : "rgba(255,255,255,0.2)",
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-1">
                    {["Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc", "Jan", "Fév", "Mar", "Avr"].map((m) => (
                      <span key={m} className="text-white/30 text-[9px]">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Recent incidents list */}
                <div className="space-y-2">
                  {[
                    { ref: "INC-2025-047", title: "Chute de plain-pied", sev: "MINEUR", color: "bg-green-500" },
                    { ref: "INC-2025-046", title: "Exposition chimique", sev: "MAJEUR", color: "bg-orange-500" },
                    { ref: "INC-2025-045", title: "Presque incident grue", sev: "SIGNIFICATIF", color: "bg-yellow-500" },
                  ].map((inc) => (
                    <div
                      key={inc.ref}
                      className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2"
                    >
                      <div className={`w-2 h-2 rounded-full ${inc.color}`} />
                      <span className="text-white/40 text-xs font-mono">{inc.ref}</span>
                      <span className="text-white/80 text-xs flex-1 truncate">{inc.title}</span>
                      <span className="text-white/40 text-[10px]">{inc.sev}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge: Bird Triangle */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-3 shadow-xl border border-slate-100">
                <p className="text-xs text-slate-400 mb-1">Pyramide de Bird</p>
                <div className="flex items-end gap-1 h-8">
                  {[100, 70, 45, 25, 12].map((h, i) => (
                    <div
                      key={i}
                      className="w-3 rounded-sm"
                      style={{
                        height: `${h}%`,
                        backgroundColor: ["#C62828","#E65100","#F9A825","#43A047","#1565C0"][i],
                        opacity: 0.8,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Floating badge: action plans */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl px-4 py-3 shadow-xl border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Plans d&apos;action</p>
                    <p className="text-sm font-bold text-slate-800">8 / 12 clos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V40C1440 40 1080 0 720 0C360 0 0 40 0 40V80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

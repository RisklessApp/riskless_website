"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";
import { APP_URL } from "@/lib/site";

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const locale = pathname.startsWith("/fr") ? "fr" : "en";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const switchLocale = () => {
    const next = locale === "en" ? "fr" : "en";
    const rest = pathname.replace(/^\/(en|fr)/, "");
    router.push(`/${next}${rest}`);
  };

  const links = [
    { href: "#features", label: t("features") },
    { href: "#how-it-works", label: t("howItWorks") },
    { href: "#pricing", label: t("pricing") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href={`/${locale}/`}
            className="flex items-center gap-2 font-bold text-xl text-primary"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className={scrolled ? "text-primary" : "text-white"}>
              Riskless
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                  scrolled ? "text-slate-700" : "text-white/80"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={switchLocale}
              className={`text-sm font-semibold px-2 py-1 rounded transition-colors ${
                scrolled
                  ? "text-slate-500 hover:text-primary"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {locale === "en" ? "FR" : "EN"}
            </button>
            {APP_URL && (
              <a
                href={APP_URL}
                className={`text-sm font-medium transition-colors ${
                  scrolled ? "text-slate-700 hover:text-primary" : "text-white/80"
                }`}
              >
                {t("login")}
              </a>
            )}
            <a
              href="#contact"
              className="bg-secondary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-secondary-dark transition-colors"
            >
              {t("demo")}
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className={`md:hidden p-2 rounded-lg ${
              scrolled ? "text-slate-700" : "text-white"
            }`}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-slate-700 hover:text-primary py-2"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
            <button
              onClick={switchLocale}
              className="text-sm font-semibold text-slate-500 hover:text-primary"
            >
              {locale === "en" ? "Français" : "English"}
            </button>
            {APP_URL && (
              <a
                href={APP_URL}
                className="text-sm font-medium text-slate-700 hover:text-primary"
              >
                {t("login")}
              </a>
            )}
            <a
              href="#contact"
              className="flex-1 bg-secondary text-white text-sm font-semibold px-4 py-2 rounded-lg text-center"
              onClick={() => setOpen(false)}
            >
              {t("demo")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

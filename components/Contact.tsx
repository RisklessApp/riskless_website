"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Send, Mail, Monitor, Globe, Download } from "lucide-react";
import { APP_URL, CONTACT_EMAIL, DEMO_DOWNLOAD_URL } from "@/lib/site";

const INPUT =
  "w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition";
const LABEL = "block text-xs font-semibold text-slate-600 mb-1.5";

type Form = { name: string; company: string; email: string; employees: string; message: string };
const EMPTY: Form = { name: "", company: "", email: "", employees: "", message: "" };

export default function Contact() {
  const t = useTranslations("contact");
  const ft = useTranslations("contact.form");
  const empOptions = ft.raw("employeesOptions") as string[];

  const info = [
    { Icon: Mail, key: "email" },
    { Icon: Monitor, key: "download" },
    ...(APP_URL ? [{ Icon: Globe, key: "online" }] : []),
  ];

  const [form, setForm] = useState<Form>(EMPTY);
  const [opened, setOpened] = useState(false);
  const set = (k: keyof Form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Aucun envoi par le site : on ouvre la messagerie du visiteur avec le message prérempli.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = ft("subject", { company: form.company.trim() });
    const body = [
      `${ft("name")} : ${form.name.trim()}`,
      `${ft("company")} : ${form.company.trim()}`,
      `${ft("email")} : ${form.email.trim()}`,
      form.employees ? `${ft("employees")} : ${form.employees}` : null,
      "",
      form.message.trim(),
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact" className="relative py-24 bg-primary">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
            height: "100%",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="inline-block bg-white/10 text-white/80 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              {t("badge")}
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">{t("title")}</h2>
            <p className="text-white/60 text-lg mb-12">{t("subtitle")}</p>

            <div className="space-y-6">
              {info.map(({ Icon, key }) => (
                <div key={key} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm">{t(`info.${key}.label`)}</p>
                    <p className="text-white font-semibold">{t(`info.${key}.value`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form, or a plain "write to us" while no address is set */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            {!CONTACT_EMAIL ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-7 h-7 text-secondary" />
                </div>
                <p className="text-lg font-bold text-primary mb-2">{t("pending.title")}</p>
                <p className="text-sm text-muted mb-6">{t("pending.text")}</p>
                <a
                  href={DEMO_DOWNLOAD_URL}
                  className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm"
                >
                  <Download className="w-4 h-4" />
                  {t("pending.download")}
                </a>
              </div>
            ) : opened ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-green-600" />
                </div>
                <p className="text-lg font-bold text-primary mb-2">{ft("success")}</p>
                <p className="text-sm text-muted mb-6">
                  {ft("fallback")}{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-secondary font-semibold">
                    {CONTACT_EMAIL}
                  </a>
                </p>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="text-sm font-semibold text-primary hover:text-secondary"
                >
                  {ft("again")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className={LABEL}>{ft("name")}</label>
                    <input id="c-name" type="text" required value={form.name} onChange={set("name")} className={INPUT} />
                  </div>
                  <div>
                    <label htmlFor="c-company" className={LABEL}>{ft("company")}</label>
                    <input id="c-company" type="text" required value={form.company} onChange={set("company")} className={INPUT} />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-email" className={LABEL}>{ft("email")}</label>
                  <input id="c-email" type="email" required value={form.email} onChange={set("email")} className={INPUT} />
                </div>

                <div>
                  <label htmlFor="c-employees" className={LABEL}>{ft("employees")}</label>
                  <select id="c-employees" value={form.employees} onChange={set("employees")} className={`${INPUT} bg-white`}>
                    <option value="">—</option>
                    {empOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-message" className={LABEL}>{ft("message")}</label>
                  {/* Limite : les liens mailto trop longs sont tronqués par certaines messageries. */}
                  <textarea
                    id="c-message"
                    rows={4}
                    maxLength={1500}
                    value={form.message}
                    onChange={set("message")}
                    className={`${INPUT} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary hover:bg-secondary-dark text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {ft("submit")}
                </button>
                <p className="text-xs text-muted text-center">{ft("note")}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

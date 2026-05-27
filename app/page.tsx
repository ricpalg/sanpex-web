"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Globe2,
  Truck,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  Factory,
  PackageCheck,
  MessageCircle,
} from "lucide-react";

const content = {
  es: {
    nav: ["Servicios", "Industrias", "Casos", "Recursos", "Contacto"],
    rfq: "Solicitar RFQ",
    heroBadge: "Abastecimiento industrial para minería e industria",
    heroTitle:
      "Encontramos, compramos e importamos repuestos industriales difíciles.",
    heroText:
      "SANPEX apoya a empresas mineras e industriales en la búsqueda global de equipos, repuestos críticos, documentación técnica y logística internacional.",
    quoteButton: "Cotizar repuesto crítico",
    capabilities: "Ver capacidades",
    servicesTitle: "Servicios",
    servicesHeading:
      "Una operación completa para abastecimiento industrial.",
  },

  en: {
    nav: ["Services", "Industries", "Projects", "Resources", "Contact"],
    rfq: "Request RFQ",
    heroBadge:
      "Industrial procurement for mining and heavy industry",
    heroTitle:
      "We source, purchase and import hard-to-find industrial spare parts.",
    heroText:
      "SANPEX supports mining and industrial companies with global sourcing, critical spare parts procurement and international logistics.",
    quoteButton: "Request Critical Part Quote",
    capabilities: "View capabilities",
    servicesTitle: "Services",
    servicesHeading:
      "Complete industrial procurement operation.",
  },
};

const images = {
  hero:
    "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=1600&auto=format&fit=crop",
  logistics:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
  industrial:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop",
};

function SimpleButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      className={`rounded-2xl px-6 py-3 font-semibold transition ${className}`}
    >
      {children}
    </button>
  );
}

function Card({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06]">
      {children}
    </div>
  );
}

export default function Page() {
  const [language, setLanguage] = useState<"es" | "en">("en");

  const t = content[language];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400 font-black text-slate-950">
              S
            </div>

            <div>
              <p className="text-lg font-bold">SANPEX</p>
              <p className="text-xs text-slate-400">
                Industrial Procurement
              </p>
            </div>
          </div>

          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            {t.nav.map((item) => (
              <a key={item} href="#">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            <SimpleButton
              className="border border-white/10 bg-white/5"
            >
              <span
                onClick={() =>
                  setLanguage(language === "en" ? "es" : "en")
                }
              >
                {language === "en" ? "ES" : "EN"}
              </span>
            </SimpleButton>

            <SimpleButton className="bg-cyan-400 text-slate-950">
              {t.rfq}
            </SimpleButton>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <img
          src={images.hero}
          alt="Mining"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-28 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-5 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200">
              {t.heroBadge}
            </div>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              {t.heroTitle}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              {t.heroText}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <SimpleButton className="bg-cyan-400 text-slate-950">
                {t.quoteButton}
              </SimpleButton>

              <SimpleButton className="border border-white/10 bg-white/5">
                {t.capabilities}
              </SimpleButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card>
              <div className="p-8">
                <div className="mb-6 flex items-center justify-between">
                  <p className="font-semibold text-cyan-200">
                    SANPEX RFQ Workflow
                  </p>

                  <ShieldCheck className="text-cyan-300" />
                </div>

                {[
                  [
                    "01",
                    "RFQ",
                    "Technical review of industrial requirements.",
                  ],
                  [
                    "02",
                    "Sourcing",
                    "Global sourcing across OEM and distributors.",
                  ],
                  [
                    "03",
                    "Validation",
                    "Lead time, technical and logistics review.",
                  ],
                  [
                    "04",
                    "Delivery",
                    "Import coordination and shipment tracking.",
                  ],
                ].map(([n, title, text]) => (
                  <div
                    key={n}
                    className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 font-black text-slate-950">
                        {n}
                      </div>

                      <div>
                        <p className="font-bold">{title}</p>
                        <p className="text-sm text-slate-400">
                          {text}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
            {t.servicesTitle}
          </p>

          <h2 className="mt-3 text-4xl font-black">
            {t.servicesHeading}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            [
              Search,
              "Industrial Sourcing",
              "Hard-to-find industrial spare parts.",
            ],
            [
              Globe2,
              "Global Procurement",
              "International supplier network.",
            ],
            [
              Truck,
              "Logistics",
              "Import and shipment coordination.",
            ],
            [
              FileCheck2,
              "Documentation",
              "Technical and compliance support.",
            ],
          ].map(([Icon, title, text]) => (
            <Card key={String(title)}>
              <div className="p-6">
                <Icon className="mb-5 h-10 w-10 text-cyan-300" />

                <h3 className="text-xl font-bold">
                  {String(title)}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {String(text)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[images.industrial, images.logistics, images.hero].map(
            (img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[2rem]"
              >
                <img
                  src={img}
                  alt="Industrial"
                  className="h-80 w-full object-cover"
                />
              </div>
            )
          )}
        </div>
      </section>

      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
                Mining & Industry
              </p>

              <h2 className="mt-3 text-5xl font-black">
                Real industrial execution.
              </h2>

              <p className="mt-6 leading-8 text-slate-300">
                SANPEX combines procurement, logistics and technical
                sourcing to support industrial and mining operations.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Automation",
                "Electrical Equipment",
                "Mining Lighting",
                "Instrumentation",
                "OEM Spare Parts",
                "Import Coordination",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
                >
                  <div className="flex items-center gap-3">
                    <PackageCheck className="text-cyan-300" />
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-[2rem] bg-cyan-400 p-10 text-slate-950">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-4xl font-black">
                Looking for a hard-to-find spare part?
              </h2>

              <p className="mt-4 max-w-2xl text-lg">
                Send us your RFQ, part number, pictures or technical
                datasheet.
              </p>
            </div>

            <div className="flex items-center justify-end">
              <SimpleButton className="bg-slate-950 text-white">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </div>
              </SimpleButton>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} SANPEX Limitada
      </footer>
    </div>
  );
}
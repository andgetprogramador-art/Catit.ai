"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import Sidebar from "@/components/Sidebar";
import MascotStage from "@/components/MascotStage";
import BentoGrid from "@/components/BentoGrid";
import { ProjectConfigurator } from "@/components/ProjectConfigurator";

import { useActiveSection } from "@/hooks/useActiveSection";
import {
  TARKY_SECTION_IDS,
  tarkyMessages,
  tarkyMoodBySection,
  type TarkySectionId,
} from "@/utils/tarkyMessages";

import { siteConfig } from "@/utils/siteConfig";

export default function HomePage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const activeSection = useActiveSection(TARKY_SECTION_IDS);
  const [isTarkyMessageOpen, setIsTarkyMessageOpen] = useState(false);
  const [hasAutoGreeted, setHasAutoGreeted] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  const sectionMessages = tarkyMessages[activeSection as TarkySectionId];
  const tarkyMessage = sectionMessages[messageIndex % sectionMessages.length];
  const tarkyMood = tarkyMoodBySection[activeSection as TarkySectionId];

  useEffect(() => {
    setMessageIndex(0);
  }, [activeSection]);

  // One discreet automatic welcome on first visit to the hero.
  useEffect(() => {
    if (hasAutoGreeted || activeSection !== "inicio") return;

    const timer = window.setTimeout(() => {
      setIsTarkyMessageOpen(true);
      setHasAutoGreeted(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [activeSection, hasAutoGreeted]);

  const handleToggleTarkyMessage = useCallback(() => {
    setIsTarkyMessageOpen((isOpen) => {
      if (isOpen) {
        return false;
      }
      setMessageIndex((current) => current + 1);
      return true;
    });
  }, []);

  const mascotProps = useMemo(
    () => ({
      message: tarkyMessage,
      isMessageOpen: isTarkyMessageOpen,
      mood: tarkyMood,
      onToggleMessage: handleToggleTarkyMessage,
    }),
    [tarkyMessage, isTarkyMessageOpen, tarkyMood, handleToggleTarkyMessage],
  );

  return (
    <div className="site-background min-h-screen">
      <Sidebar />

      <main className="min-h-screen pt-[72px] md:ml-[264px] md:pt-0">
        {/* =========================================
            HERO
        ========================================= */}

        <section
          id="inicio"
          className="section-shell flex min-h-[calc(100svh-72px)] flex-col items-center justify-center py-14 text-center md:min-h-screen md:py-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-catit-primary/20 bg-catit-primary/[0.06] px-4 py-2">
            <Sparkles size={13} className="text-catit-primary" />

            <span className="text-[9px] font-bold tracking-[0.2em] text-catit-primary sm:text-[10px]">
              {siteConfig.hero.eyebrow}
            </span>
          </div>

          <div className="w-full max-w-3xl">
            <MascotStage className="mx-auto max-w-[560px]" {...mascotProps} />

            <h1 className="mt-1 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
              Software a medida, apps y agentes de IA listos para operar.
              <span className="gradient-text mt-2 block text-2xl sm:text-3xl md:text-4xl">
                {siteConfig.hero.title}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-catit-muted sm:text-base md:text-lg">
              {siteConfig.hero.description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#contacto" className="btn-primary" onClick={() => setIsQuoteOpen(true)}>
                Empezar cotización
                <ArrowUpRight size={17} />
              </a>

              <a href="#soluciones" className="btn-secondary">
                {siteConfig.hero.secondaryCta}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* =========================================
            CREDIBILITY STRIP
        ========================================= */}

        <section
          aria-label="Compromisos de entrega"
          className="section-shell"
        >
          <div className="glass-panel grid grid-cols-1 gap-6 rounded-card px-6 py-8 text-center sm:grid-cols-3">
            {[
              {
                metric: "Alcance total",
                label: "De la idea al despliegue: software, apps y agentes de IA.",
              },
              {
                metric: "Discovery en días",
                label: "Primeras decisiones de alcance en 1–2 semanas.",
              },
              {
                metric: "Entrega operativa",
                label: "Soluciones listas para operar, no prototipos.",
              },
            ].map((item) => (
              <div key={item.metric}>
                <p className="text-sm font-bold text-catit-primary">{item.metric}</p>
                <p className="mt-2 text-xs leading-relaxed text-catit-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================
            BENTO GRID / BUSINESS LINES
        ========================================= */}

        <section className="section-shell section-spacing py-20 md:py-28">
          <BentoGrid />
        </section>

        {/* =========================================
            CONTACT
        ========================================= */}

        <section
          id="contacto"
          className="section-shell pb-24 pt-10"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-catit-primary/20 bg-gradient-to-br from-[#15343B] via-[#10242D] to-[#101820] p-7 shadow-glow sm:p-10 md:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-catit-primary/10 blur-3xl"
            />

            <div className="relative max-w-2xl">
              <p className="eyebrow mb-4">
                {siteConfig.sections.contact.eyebrow}
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                {siteConfig.sections.contact.title}
              </h2>

              <p className="mt-5 max-w-xl leading-relaxed text-catit-muted">
                {siteConfig.sections.contact.description}
              </p>

              <a
                href="#contacto"
                className="btn-primary mt-8"
                onClick={() => setIsQuoteOpen(true)}
              >
                {siteConfig.sections.contact.cta}
                <ArrowUpRight size={17} />
              </a>

              <p className="mt-5 text-xs text-catit-muted">
                TARKY · Tu compañero para explorar y construir.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================
            FOOTER
        ========================================= */}

        <footer className="border-t border-white/[0.07]">
          <div className="section-shell flex flex-col items-center justify-between gap-3 py-7 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="CAtiT.ai"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                className="h-9 w-9 rounded-lg object-contain p-1"
                style={{ background: "var(--logo-canvas)" }}
              />
              <p className="text-xs text-catit-muted">
                © {new Date().getFullYear()} CAtiT.ai. Todos los derechos reservados.
              </p>
            </div>

            <a
              href="#inicio"
              className="inline-flex items-center gap-2 text-xs text-catit-muted transition hover:text-catit-primary"
            >
              Volver al inicio
              <ArrowUpRight size={13} />
            </a>
          </div>
        </footer>

        <ProjectConfigurator
          isOpen={isQuoteOpen}
          onOpen={() => setIsQuoteOpen(true)}
          onClose={() => setIsQuoteOpen(false)}
        />
      </main>
    </div>
  );
}

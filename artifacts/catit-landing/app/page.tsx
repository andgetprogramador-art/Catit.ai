"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProjectConfigurator } from "../components/ProjectConfigurator";

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.classList.toggle("light", !isDark);
  }, [isDark]);

  return (
    <main className="flex min-h-screen flex-col bg-background text-text transition-colors duration-300">
      <nav className="sticky top-0 z-40 w-full border-b border-border bg-surface/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-golden-2 md:px-golden-3">
          <a href="#inicio" className="flex items-center gap-golden-1" aria-label="CAtiT.ai, inicio">
            <img
              src="/logo.png"
              alt="CAtiT.ai Logo"
              className="h-10 w-10 rounded-full bg-white p-1 object-contain"
            />
            <span className="font-display text-xl font-bold tracking-tight">CAtiT.ai</span>
          </a>

          <div className="hidden items-center gap-golden-3 text-sm font-medium text-muted md:flex">
            <a href="#agencia" className="transition-colors hover:text-primary">
              Hacemos tu App
            </a>
            <a href="#saas" className="transition-colors hover:text-primary">
              Productos
            </a>
          </div>

          <div className="flex items-center gap-golden-1 sm:gap-golden-2">
            <button
              type="button"
              onClick={() => setIsDark((current) => !current)}
              className="rounded-full border border-border bg-surface p-2 text-text transition-colors hover:text-primary"
              aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
              aria-pressed={!isDark}
              title="Cambiar tema"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <button
              type="button"
              onClick={() => setIsQuoteOpen(true)}
              className="rounded-full bg-primary px-golden-2 py-2 text-sm font-semibold text-[#10141a] transition-transform hover:scale-105"
            >
              Cotizar Proyecto
            </button>
          </div>
        </div>
      </nav>

      <section
        id="inicio"
        className="relative px-golden-2 pb-[calc(0.5rem*1.618*6)] pt-[calc(0.5rem*1.618*8)]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-golden-5 lg:grid-cols-[1.618fr_1fr]">
          <div className="space-y-golden-2 text-center lg:text-left">
            <div className="inline-block rounded-full border border-border bg-surface px-golden-2 py-golden-1 text-sm font-semibold text-primary">
              Software a la medida
            </div>
            <h1 className="font-display text-balance text-5xl leading-[1.1] font-extrabold tracking-tight md:text-7xl">
              Construimos el software que{" "}
              <span className="text-primary">tu operación</span> necesita.
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted md:text-xl lg:mx-0">
              No necesitas saber de programación ni diseño. Tú defines qué entra
              y qué sale; de toda la ingeniería, interfaces y servidores nos
              encargamos nosotros.
            </p>
            <div className="flex flex-wrap justify-center gap-golden-2 lg:justify-start">
              <button
                type="button"
                onClick={() => setIsQuoteOpen(true)}
                className="rounded-full bg-primary px-golden-3 py-golden-2 font-bold text-[#10141a] transition-transform hover:scale-105"
              >
                Cotizar mi proyecto
              </button>
              <a
                href="#saas"
                className="rounded-full border border-border px-golden-3 py-golden-2 font-semibold text-text transition-colors hover:border-primary hover:text-primary"
              >
                Ver productos
              </a>
            </div>
          </div>

          <figure className="relative mx-auto flex max-w-sm items-center justify-center rounded-xl border border-border bg-surface/60 p-golden-3 shadow-2xl">
            <img
              src="/mascota.png"
              alt="Mascota CAtiT"
              className="h-auto w-full animate-float rounded-xl object-contain"
            />
          </figure>
        </div>
      </section>

      <ProjectConfigurator
        isOpen={isQuoteOpen}
        onOpen={() => setIsQuoteOpen(true)}
        onClose={() => setIsQuoteOpen(false)}
      />

      <section id="saas" className="border-y border-border bg-surface px-golden-2 py-golden-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-golden-5 text-center">
            <div className="mb-golden-2 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-golden-2 py-golden-1 text-sm font-bold text-accent">
              <span className="animate-pulse" aria-hidden="true">
                🚧
              </span>
              En construcción (WIP)
            </div>
            <h2 className="font-display text-balance mb-golden-2 text-4xl font-bold md:text-5xl">
              Nuestro Portafolio de Productos
            </h2>
            <p className="mx-auto max-w-2xl text-muted">
              No solo desarrollamos esta plataforma SaaS: en CAtiT.ai estamos
              trabajando en un portafolio de productos propios y soluciones de
              propiedad intelectual.
            </p>
          </div>

          <div className="grid gap-golden-3 md:grid-cols-2 lg:grid-cols-3">
            <article className="group relative overflow-hidden rounded-xl border border-primary/30 bg-background p-golden-3 transition-transform hover:-translate-y-1">
              <div className="absolute top-0 right-0 rounded-bl-lg bg-primary px-3 py-1 text-xs font-bold text-[#10141a]">
                En Desarrollo
              </div>
              <div className="mb-golden-2 text-3xl" aria-hidden="true">
                🚛
              </div>
              <h3 className="font-display mb-golden-1 text-lg font-bold">Proyecto CAtiT.ai (SaaS)</h3>
              <p className="text-sm leading-relaxed text-muted">
                Plataforma de gestión operativa, flotas e industria. Captura y
                valida datos en 6 pasos.
              </p>
            </article>

            {[
              { icon: "📅", title: "Red Social de Eventos", description: "Conectando personas a través de experiencias y planificación inteligente." },
              { icon: "💻", title: "Asistente Virtual de Escritorio", description: "Potenciando la productividad diaria directamente en tu PC o Mac." },
              { icon: "🤖", title: "Asistente Virtual Personal", description: "Tu secretario inteligente para la vida diaria." },
              { icon: "🧠", title: "Extensión de Redes Neuronales", description: "Herramientas avanzadas de IA para entornos específicos." },
              { icon: "🎮", title: "Juego en 2D", description: "Explorando nuevas formas de interacción digital y entretenimiento." },
            ].map((product) => (
              <article
                key={product.title}
                className="rounded-xl border border-border bg-background p-golden-3 transition-transform hover:-translate-y-1"
              >
                <div className="mb-golden-2 text-3xl" aria-hidden="true">{product.icon}</div>
                <h3 className="font-display mb-golden-1 text-lg font-bold">{product.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{product.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background px-golden-2 py-golden-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-golden-2 text-sm text-muted md:flex-row">
          <div className="flex items-center gap-golden-1">
            <img
              src="/logo.png"
              alt="CAtiT.ai Logo"
              className="h-10 w-10 rounded-full bg-white p-1 object-contain"
            />
            <span>© 2026 CAtiT.ai. Todos los derechos reservados.</span>
          </div>
          <div className="flex gap-golden-2">
            <Link
              href="/privacidad"
              className="transition-colors hover:text-text"
            >
              Aviso de Privacidad
            </Link>
            <a href="#" className="transition-colors hover:text-text">
              Términos de Uso
            </a>
            <a href="#" className="transition-colors hover:text-text">
              Política de Cookies
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

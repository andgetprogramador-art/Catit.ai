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
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-surface/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="#inicio" className="flex items-center gap-3" aria-label="CAtiT.ai, inicio">
            <img
              src="/logo.png"
              alt="CAtiT.ai Logo"
              className="h-10 w-10 rounded-full bg-white p-1 object-contain"
            />
            <span className="text-xl font-bold tracking-tight">CAtiT.ai</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
            <a href="#agencia" className="transition-colors hover:text-primary">
              Hacemos tu App
            </a>
            <a href="#saas" className="transition-colors hover:text-primary">
              Productos
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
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
              className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-[#10141a] transition-transform hover:scale-105 sm:px-5"
            >
              Cotizar Proyecto
            </button>
          </div>
        </div>
      </nav>

      <section id="inicio" className="relative px-6 pb-16 pt-24">
        <div id="agencia" className="mx-auto max-w-4xl space-y-6 text-center">
          <img
            src="/mascota.png"
            alt="Mascota CAtiT"
            className="mx-auto mb-8 h-auto w-56 animate-float rounded-3xl md:w-64"
          />

          <div className="mb-4 inline-block rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary">
            Software a la medida
          </div>
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight md:text-6xl">
            Construimos el software que{" "}
            <span className="text-primary">tu operación</span> necesita.
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            No necesitas saber de programación ni diseño. Tú defines qué entra
            y qué sale; de toda la ingeniería, interfaces y servidores nos
            encargamos nosotros.
          </p>
        </div>
      </section>

      <ProjectConfigurator
        isOpen={isQuoteOpen}
        onOpen={() => setIsQuoteOpen(true)}
        onClose={() => setIsQuoteOpen(false)}
      />

      <section id="saas" className="border-y border-border bg-surface px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
              <span className="animate-pulse" aria-hidden="true">
                🚧
              </span>
              En construcción (WIP)
            </div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Nuestro Portafolio de Productos
            </h2>
            <p className="mx-auto max-w-2xl text-muted">
              No solo desarrollamos esta plataforma SaaS: en CAtiT.ai estamos
              trabajando en un portafolio de productos propios y soluciones de
              propiedad intelectual.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border border-primary/30 bg-background p-6">
              <div className="absolute top-0 right-0 rounded-bl-lg bg-primary px-3 py-1 text-xs font-bold text-[#10141a]">
                En Desarrollo
              </div>
              <div className="mb-4 text-3xl" aria-hidden="true">
                🚛
              </div>
              <h3 className="mb-2 text-lg font-bold">Proyecto CAtiT.ai (SaaS)</h3>
              <p className="text-sm text-muted">
                Plataforma de gestión operativa, flotas e industria. Captura y
                valida datos en 6 pasos.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 opacity-85">
              <div className="mb-4 text-3xl" aria-hidden="true">📅</div>
              <h3 className="mb-2 text-lg font-bold">Red Social de Eventos</h3>
              <p className="text-sm text-muted">
                Conectando personas a través de experiencias y planificación inteligente.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 opacity-85">
              <div className="mb-4 text-3xl" aria-hidden="true">💻</div>
              <h3 className="mb-2 text-lg font-bold">
                Asistente Virtual de Escritorio
              </h3>
              <p className="text-sm text-muted">
                Potenciando la productividad diaria directamente en tu PC o Mac.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 opacity-85">
              <div className="mb-4 text-3xl" aria-hidden="true">🤖</div>
              <h3 className="mb-2 text-lg font-bold">Asistente Virtual Personal</h3>
              <p className="text-sm text-muted">
                Tu secretario inteligente para la vida diaria.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 opacity-85">
              <div className="mb-4 text-3xl" aria-hidden="true">🧠</div>
              <h3 className="mb-2 text-lg font-bold">
                Extensión de Redes Neuronales
              </h3>
              <p className="text-sm text-muted">
                Herramientas avanzadas de IA para entornos específicos.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 opacity-85">
              <div className="mb-4 text-3xl" aria-hidden="true">🎮</div>
              <h3 className="mb-2 text-lg font-bold">Juego en 2D</h3>
              <p className="text-sm text-muted">
                Explorando nuevas formas de interacción digital y entretenimiento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-muted md:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="CAtiT.ai Logo"
              className="h-10 w-10 rounded-full bg-white p-1 object-contain"
            />
            <span>© 2026 CAtiT.ai. Todos los derechos reservados.</span>
          </div>
          <div className="flex gap-6">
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

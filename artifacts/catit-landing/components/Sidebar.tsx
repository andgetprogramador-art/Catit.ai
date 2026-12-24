"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  FlaskConical,
  House,
  Layers3,
  Mail,
  Menu,
  Package,
  X,
} from "lucide-react";

import ThemeToggle from "@/components/ThemeToggle";
import { siteConfig } from "@/utils/siteConfig";

const navigationIcons = {
  inicio: House,
  soluciones: Layers3,
  productos: Package,
  innovacion: FlaskConical,
  contacto: Mail,
} as const;

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("inicio");

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavigation = (id: string) => {
    setActiveItem(id);
    setIsOpen(false);
  };

  const navigationContent = (
    <>
      <div className="mb-10 flex items-center gap-3">
        <img
          src="/logo.png"
          alt="CAtiT.ai"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.nextElementSibling?.classList.remove("hidden");
          }}
          className="h-11 w-11 rounded-lg object-contain p-1"
          style={{ background: "var(--logo-canvas)" }}
        />
        <div
          className="hidden h-11 w-11 place-items-center rounded-2xl border border-catit-primary/30 bg-catit-primary/10 text-catit-primary shadow-glow"
          aria-hidden="true"
        >
          <Code2 size={23} strokeWidth={2.2} />
        </div>

        <div>
          <p className="text-xl font-bold tracking-tight text-white">
            CAtiT<span className="text-catit-primary">.ai</span>
          </p>
          <p className="text-[10px] tracking-[0.2em] text-catit-muted">
            TECHNOLOGY STUDIO
          </p>
        </div>
      </div>

      <div className="mb-4">
        <p className="px-3 text-[10px] font-bold tracking-[0.2em] text-catit-muted">
          EXPLORAR
        </p>
      </div>

      <nav aria-label="Navegación principal" className="flex flex-col gap-2">
        {siteConfig.navigation.map((item) => {
          const Icon = navigationIcons[item.id as keyof typeof navigationIcons];
          const isActive = activeItem === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => handleNavigation(item.id)}
              className={`group flex items-center gap-3 rounded-xl border px-3 py-3 transition-all duration-200 ${
                isActive
                  ? "border-catit-primary/20 bg-catit-primary/10 text-catit-primary"
                  : "border-transparent text-catit-muted hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <Icon
                size={18}
                strokeWidth={1.8}
                className="shrink-0"
              />

              <span className="flex-1 text-sm font-medium">
                {item.label}
              </span>

              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-catit-primary shadow-glow" />
              )}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto pt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-catit-primary" />
            <span className="text-[10px] font-bold tracking-[0.16em] text-catit-primary">
              TARKY ONLINE
            </span>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-catit-muted">
            ¿Tienes una idea? Estoy listo para ayudarte a explorarla.
          </p>

          <a
            href="#contacto"
            onClick={() => handleNavigation("contacto")}
            className="flex items-center justify-between text-sm font-semibold text-white transition-colors hover:text-catit-primary"
          >
            Hablemos
            <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="mt-6 px-2 text-[10px] text-catit-muted">
          © {new Date().getFullYear()} CAtiT.ai
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* MOBILE TOPBAR */}
      <header className="glass-panel fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between border-b border-white/10 px-5 md:hidden">
        <a href="#inicio" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="CAtiT.ai"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.nextElementSibling?.classList.remove("hidden");
            }}
            className="h-9 w-9 rounded-lg object-contain p-1"
            style={{ background: "var(--logo-canvas)" }}
          />
          <div
            className="hidden h-9 w-9 place-items-center rounded-xl bg-catit-primary/10 text-catit-primary"
            aria-hidden="true"
          >
            <Code2 size={20} />
          </div>

          <span className="text-lg font-bold text-white">
            CAtiT<span className="text-catit-primary">.ai</span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((previous) => !previous)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-catit-primary/40 hover:text-catit-primary"
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* DESKTOP SIDEBAR */}
      <aside className="glass-panel fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-white/10 px-5 py-7 md:flex">
        <div className="mb-8 flex items-center justify-end">
          <ThemeToggle />
        </div>
        {navigationContent}
      </aside>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
        onClick={() => setIsOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <aside
        id="mobile-navigation"
        aria-label="Menú móvil"
        aria-hidden={!isOpen}
        className={`glass-panel fixed inset-y-0 left-0 z-[70] flex w-[min(84vw,320px)] flex-col border-r border-white/10 px-5 py-7 transition-transform duration-300 ease-out md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex justify-end">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setIsOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-catit-muted hover:text-white"
          >
            <X size={19} />
          </button>
        </div>

        {navigationContent}
      </aside>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

type SectionMessage = {
  id: string;
  message: string;
};

const SECTION_MESSAGES: SectionMessage[] = [
  { id: "inicio", message: "¡Hola! Bienvenido a CAtiT.ai" },
  { id: "saas", message: "Mira todo lo que estamos construyendo" },
  { id: "configurador", message: "¡No te preocupes, tus datos están seguros!" },
  { id: "login", message: "Ingresa para ver tus proyectos" },
];

const DEFAULT_MESSAGE = "¡Hola! Bienvenido a CAtiT.ai";

export function Mascot() {
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [isVisible, setIsVisible] = useState(true);
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sections = SECTION_MESSAGES
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const match = SECTION_MESSAGES.find(
            ({ id }) => id === visible.target.id,
          );
          if (match) setMessage(match.message);
        }
      },
      { threshold: [0.25, 0.5] },
    );

    sections.forEach((section) => observerRef.current?.observe(section));
    return () => observerRef.current?.disconnect();
  }, []);

  const toggleVisibility = () => setIsVisible((current) => !current);
  const hideMascot = () => {
    setIsVisible(false);
    setIsTooltipOpen(false);
  };

  return (
    <>
      {isVisible && (
        <div className="fixed right-[calc(0.5rem*1.618*2)] bottom-[calc(0.5rem*1.618*2)] z-50 flex items-end gap-2">
          {isTooltipOpen && (
            <div
              role="status"
              className="animate-tooltip-in max-w-56 rounded-xl border border-border bg-surface/95 px-4 py-3 text-sm font-medium text-text shadow-xl backdrop-blur"
            >
              {message}
            </div>
          )}
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              onClick={() => setIsTooltipOpen((current) => !current)}
              onMouseEnter={() => setIsTooltipOpen(true)}
              onMouseLeave={() => setIsTooltipOpen(false)}
              aria-label="Mascota CAtiT: haz clic para ver un consejo"
              className="animate-mascot-breathe block h-14 w-14 overflow-hidden rounded-full border border-primary/40 bg-surface shadow-xl transition-transform hover:scale-110"
            >
              <img
                src="/mascota.png"
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
            </button>
            <button
              type="button"
              onClick={hideMascot}
              aria-label="Ocultar mascota"
              className="text-xs text-muted transition-colors hover:text-text"
            >
              Ocultar
            </button>
          </div>
        </div>
      )}
      {!isVisible && (
        <button
          type="button"
          onClick={toggleVisibility}
          aria-label="Mostrar mascota"
          className="fixed right-6 bottom-6 z-50 h-9 w-9 rounded-full border border-border bg-surface/90 text-muted shadow-lg backdrop-blur transition-colors hover:text-text"
        >
          🐱
        </button>
      )}
    </>
  );
}

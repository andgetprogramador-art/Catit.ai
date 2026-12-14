import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const resolveByScrollPosition = () => {
      const probe = window.innerHeight * 0.4;
      let current = sectionIds[0] ?? "";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const listenToScroll = () => {
      resolveByScrollPosition();
      window.addEventListener("scroll", resolveByScrollPosition, {
        passive: true,
      });
      return () =>
        window.removeEventListener("scroll", resolveByScrollPosition);
    };

    const elements =
      typeof window.IntersectionObserver === "undefined"
        ? []
        : sectionIds
            .map((id) => document.getElementById(id))
            .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return listenToScroll();
    }

    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.intersectionRatio);
        }

        let best: HTMLElement | null = null;
        let bestRatio = 0;
        for (const element of elements) {
          const ratio = ratios.get(element) ?? 0;
          if (ratio > bestRatio) {
            best = element;
            bestRatio = ratio;
          }
        }

        if (best && bestRatio > 0) {
          setActiveSection(best.id);
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}

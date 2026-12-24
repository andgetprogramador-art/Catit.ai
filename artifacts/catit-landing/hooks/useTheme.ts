"use client";

import { useCallback, useEffect, useState } from "react";

const THEME_KEY = "catit_theme";

export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(THEME_KEY);
    } catch {
      stored = null;
    }

    if (stored === "dark" || stored === "light") {
      setIsDark(stored === "dark");
      return;
    }

    const prefersLight = window.matchMedia(
      "(prefers-color-scheme: light)",
    ).matches;
    setIsDark(!prefersLight);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.classList.toggle("light", !isDark);
  }, [isDark]);

  const toggle = useCallback(() => {
    setIsDark((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(THEME_KEY, next ? "dark" : "light");
      } catch {
        // La preferencia no persiste si el almacenamiento no está disponible.
      }
      return next;
    });
  }, []);

  return { isDark, toggle };
}

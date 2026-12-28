"use client";

import { useEffect } from "react";

export type Theme = "light" | "dark";

export function getPreferredTheme(): Theme {
  try {
    const savedTheme = window.localStorage.getItem("jal-sankalp-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return savedTheme === "dark" || (savedTheme !== "light" && prefersDark) ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export default function ThemeBootstrap() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      try {
        if (!window.localStorage.getItem("jal-sankalp-theme")) applyTheme(getPreferredTheme());
      } catch {
        applyTheme(getPreferredTheme());
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return null;
}

"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.dataset.theme === "dark";
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    setDark(isDark);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const nextDark = root.dataset.theme !== "dark";
    const nextTheme = nextDark ? "dark" : "light";
    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;
    try { window.localStorage.setItem("jal-sankalp-theme", nextTheme); } catch { /* Keep the current page theme even without storage. */ }
    setDark(nextDark);
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Dark mode is on. Switch to light mode" : "Dark mode is off. Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></> : <path d="M20.8 15.6A8.5 8.5 0 0 1 8.4 3.2 8.6 8.6 0 1 0 20.8 15.6Z" />}
      </svg>
    </button>
  );
}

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
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="3.75" fill="currentColor" stroke="none" />
            <path d="M12 2v2.25M12 19.75V22M2 12h2.25M19.75 12H22M4.93 4.93l1.6 1.6M17.47 17.47l1.6 1.6M19.07 4.93l-1.6 1.6M6.53 17.47l-1.6 1.6" />
          </>
        ) : (
          <path d="M20 15.3A8.25 8.25 0 0 1 8.7 4a8.25 8.25 0 1 0 11.3 11.3Z" fill="currentColor" stroke="none" />
        )}
      </svg>
    </button>
  );
}

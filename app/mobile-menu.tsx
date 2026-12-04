"use client";

import { useEffect, useState } from "react";
import { event } from "./event";
import PhotosLink from "./photos-link";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Programme", "#programme"],
  ["Speakers", "#speakers"],
  ["Organizers", "#committee"],
  ["Venue", "#venue"],
] as const;

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="nav-menu">
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>
      <nav id="primary-navigation" aria-label="Main navigation" data-open={open}>
        {links.map(([label, href]) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <div className="mobile-nav-actions">
          <PhotosLink className="mobile-nav-action mobile-nav-photos" onNavigate={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7a2 2 0 0 1 2-2h3l2-2h2l2 2h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            <span>Event Photos (Google Drive)</span>
          </PhotosLink>
          <a
            className="mobile-nav-action mobile-nav-cert"
            href="/certificate-download"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 17v3h14v-3" />
            </svg>
            <span>Download Certificate</span>
          </a>
          <a
            className="mobile-nav-action mobile-nav-reg"
            href={event.registration}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            <span>Register now</span>
          </a>
        </div>
      </nav>
    </div>
  );
}

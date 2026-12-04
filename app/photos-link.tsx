"use client";

import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { event } from "./event";

function ToastPortal({ children }: { children: ReactNode }) {
  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
}

export function isPhotosUrlConfigured() {
  return Boolean(event.photosUrl && !event.photosUrl.includes("REPLACE_WITH_"));
}

export default function PhotosLink({
  className,
  children,
  onNavigate,
}: {
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  const [showNotice, setShowNotice] = useState(false);
  const configured = isPhotosUrlConfigured();

  return (
    <>
      <a
        className={`${className ?? ""}${configured ? "" : " photos-link-pending"}`.trim()}
        href={configured ? event.photosUrl : "#photos-pending"}
        target={configured ? "_blank" : undefined}
        rel={configured ? "noreferrer" : undefined}
        aria-label="Event photos on Google Drive"
        aria-disabled={!configured}
        title={configured ? "Open the event photo album in Google Drive" : "Event photos are coming soon"}
        onClick={(e) => {
          if (!configured) {
            e.preventDefault();
            setShowNotice(true);
            window.setTimeout(() => setShowNotice(false), 4500);
          }
          onNavigate?.();
        }}
      >
        {children}
      </a>
      {showNotice && (
        <ToastPortal>
          <div className="nav-toast" role="status" aria-live="polite">
            <span>Event photos are coming soon. The Google Drive link will be available here.</span>
          <button type="button" aria-label="Dismiss notice" onClick={() => setShowNotice(false)}>
            ×
          </button>
          </div>
        </ToastPortal>
      )}
    </>
  );
}

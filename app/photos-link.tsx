import type { ReactNode } from "react";
import { event } from "./event";

export default function PhotosLink({
  className,
  children,
  onNavigate,
}: {
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <a
      className={className}
      href={event.photosUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Event photos on Google Drive"
      title="Open the event photo album in Google Drive"
      onClick={onNavigate}
    >
      {children}
    </a>
  );
}

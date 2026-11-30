import type { Metadata } from "next";
import type { ReactNode } from "react";
import { event } from "./event";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "BHU Jal Sankalp · SLCR Knowledge Colloquium Series 2",
  description: `International Symposium on ${event.theme}. ${event.date} at ${event.campus}.`,
  icons: { icon: "/series-emblem.png", apple: "/series-emblem.png" },
  openGraph: {
    title: "BHU Jal Sankalp · Series 2",
    description: `${event.date} at ${event.campus}. Programme, speakers and registration.`,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            var savedTheme = localStorage.getItem("jal-sankalp-theme");
            var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            var activeTheme = savedTheme === "dark" || (savedTheme !== "light" && prefersDark) ? "dark" : "light";
            document.documentElement.dataset.theme = activeTheme;
            document.documentElement.style.colorScheme = activeTheme;
          } catch (_) {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

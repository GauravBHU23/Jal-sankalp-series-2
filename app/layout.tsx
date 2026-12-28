import type { Metadata } from "next";
import type { ReactNode } from "react";
import { event } from "./event";
import ThemeBootstrap from "./theme-bootstrap";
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

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("jal-sankalp-theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var theme=t==="dark"||(t!=="light"&&d)?"dark":"light";var r=document.documentElement;r.dataset.theme=theme;r.style.colorScheme=theme;}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <ThemeBootstrap />
        {children}
      </body>
    </html>
  );
}

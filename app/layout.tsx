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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeBootstrap />
        {children}
      </body>
    </html>
  );
}

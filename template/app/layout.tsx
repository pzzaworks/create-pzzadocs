import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { RootProvider } from "pzzadocs/ui";
import "pzzadocs/styles.css";

import config from "@/docs.config";

const sans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--pd-font-sans",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--pd-font-mono",
});

export const metadata: Metadata = {
  title: {
    default: config.title,
    template: `%s | ${config.title}`,
  },
  description: config.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <RootProvider theme={config.theme} search={config.search}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}

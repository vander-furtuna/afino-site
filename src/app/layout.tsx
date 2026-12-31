import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { ThemeScript } from "@/shared/components/theme/theme-script.component";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/shared/constants/site.constant";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: "Afino",
  openGraph: { type: "website", url: "/", siteName: "Afino", locale: "pt_BR", title: SITE_TITLE, description: SITE_DESCRIPTION },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f3f3" },
    { media: "(prefers-color-scheme: dark)", color: "#202020" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // O tema é aplicado por script antes da hidratação, por isso o atributo difere do que foi gerado.
    <html lang="pt-BR" id="inicio" suppressHydrationWarning>
      <head>
        {/* O GitHub Pages não aceita cabeçalhos próprios: esta parte da política vai na página. */}
        <meta httpEquiv="Content-Security-Policy" content="base-uri 'self'; object-src 'none'" />
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { ThemeScript } from "@/shared/components/theme/theme-script.component";

const TITLE = "Afino: equalizador de som para Windows 11";
const DESCRIPTION = "Ajuste o som do Windows inteiro com um equalizador leve e de código aberto. Versão beta.";

export const metadata: Metadata = {
  // O endereço final entra na publicação (deploy.yml). Sem ele, a imagem de compartilhamento não abre fora daqui.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Afino",
  openGraph: { type: "website", siteName: "Afino", locale: "pt_BR", title: TITLE, description: DESCRIPTION },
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

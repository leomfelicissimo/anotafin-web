import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Anotafin - Controle de Gastos Simples para Casais",
    template: "%s | Anotafin",
  },
  description: "Simples, rápido e objetivo. Registre seus gastos diariamente e tenha visibilidade completa do dinheiro da sua família. O jeito mais fácil de saber para onde o dinheiro está indo.",
  keywords: [
    "controle de gastos",
    "finanças pessoais",
    "controle financeiro",
    "gastos familiares",
    "economia doméstica",
    "gestão financeira",
    "app de gastos",
    "controle de despesas",
    "finanças para casais",
    "orçamento familiar",
  ],
  authors: [{ name: "Anotafin" }],
  creator: "Anotafin",
  publisher: "Anotafin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://anotafin.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://anotafin.com",
    title: "Anotafin - Controle de Gastos Simples para Casais",
    description: "Simples, rápido e objetivo. Registre seus gastos diariamente e tenha visibilidade completa do dinheiro da sua família.",
    siteName: "Anotafin",
    images: [
      {
        url: "/anotadin-logo.png",
        width: 1200,
        height: 630,
        alt: "Anotafin - Controle de Gastos para Casais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anotafin - Controle de Gastos Simples para Casais",
    description: "Simples, rápido e objetivo. Registre seus gastos diariamente e tenha visibilidade completa do dinheiro da sua família.",
    images: ["/anotadin-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Adicione aqui os códigos de verificação quando disponíveis
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // Often good for "app-like" feel to prevent accidental zooming on inputs
  themeColor: "#F0FDF4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground overflow-y-auto`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

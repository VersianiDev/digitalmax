import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  title: "DIGITALMAX | IA, Sites e Estratégias Digitais para Empresas",
  description:
    "A DIGITALMAX cria sites profissionais, automações com IA, Google Meu Negócio, tráfego pago e estratégias digitais para empresas que querem crescer.",
  keywords: [
    "DIGITALMAX",
    "agência digital",
    "sites profissionais",
    "automação com IA",
    "Google Meu Negócio",
    "tráfego pago"
  ],
  openGraph: {
    title: "DIGITALMAX | IA, Sites e Estratégias Digitais para Empresas",
    description: siteConfig.positioning,
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/digitalmax-hero.png",
        width: 1200,
        height: 900,
        alt: "Mockup premium com dashboards digitais da DIGITALMAX"
      }
    ]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}

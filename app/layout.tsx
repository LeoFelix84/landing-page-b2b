import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Estrutura Pré-fabricada — Sua Solução em Concreto",
  description:
    "Estruturas pré-fabricadas de concreto para incorporadores. Reduza prazos, elimine desperdícios e antecipe seu ROI.",
  openGraph: {
    title: "Estrutura Pré-fabricada — Sua Solução em Concreto",
    description:
      "Reduza prazos, elimine desperdícios e antecipe seu ROI com estruturas pré-fabricadas de concreto.",
    url: "https://landing-page-b2b-eta.vercel.app",
    siteName: "Estrutura Pré-fabricada",
    images: [
      {
        url: "https://landing-page-b2b-eta.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* GA4 */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}');
            `,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {/* Schema JSON-LD Otimizado (SEO + AEO + GEO) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "LocalBusiness",
                  "name": "Sua Marca",
                  "description":
                    "Estruturas pré-fabricadas de concreto para incorporadores. Redução de prazos e custos na construção industrializada.",
                  "url": "https://landing-page-b2b-eta.vercel.app",
                  "telephone": "(11) 99999-9999",
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "São Paulo",
                    "addressRegion": "SP",
                    "addressCountry": "BR",
                  },
                  "areaServed": "BR",
                  "priceRange": "$$$",
                },
                {
                  "@type": "FAQPage",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "A estrutura pré-fabricada é mais cara?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Não. Apesar do metro cúbico do concreto ser maior, o custo global da obra cai em média 15% ao zerar formas, escoramentos e reduzir mão de obra em 70%, além de antecipar o faturamento.",
                      },
                    },
                    {
                      "@type": "Question",
                      "name": "Qual o prazo de uma obra pré-fabricada?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Uma obra que levaria 12 a 18 meses no método convencional pode ser entregue em 4 a 6 meses com estrutura pré-fabricada de concreto.",
                      },
                    },
                    {
                      "@type": "Question",
                      "name": "É possível personalizar o projeto arquitetônico?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Sim. A engenharia mapeia o projeto arquitetônico e fabrica as peças sob medida, mantendo a estética original com os ganhos da montagem industrializada.",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}

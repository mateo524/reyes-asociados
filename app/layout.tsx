import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LegalServiceSchema, OrganizationSchema } from "@/components/shared/StructuredData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Reyes & Asociados | Estudio Jurídico",
    template: "%s | Reyes & Asociados",
  },
  description:
    "Estudio jurídico argentino especializado en derecho laboral, civil, comercial y empresarial. Soluciones jurídicas estratégicas para personas y empresas.",
  keywords: [
    "estudio jurídico",
    "abogados Argentina",
    "derecho laboral",
    "derecho civil",
    "derecho comercial",
    "asesoramiento legal",
    "litigios",
  ],
  authors: [{ name: "Reyes & Asociados" }],
  creator: "Reyes & Asociados",
  metadataBase: new URL("https://reyesasociados.com.ar"),
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Reyes & Asociados",
    title: "Reyes & Asociados | Estudio Jurídico",
    description:
      "Soluciones jurídicas estratégicas para personas y empresas en Argentina.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reyes & Asociados | Estudio Jurídico",
    description:
      "Soluciones jurídicas estratégicas para personas y empresas en Argentina.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen flex flex-col">
          {children}
          <LegalServiceSchema />
          <OrganizationSchema />
        </body>
    </html>
  );
}

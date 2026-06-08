import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import PracticeAreas from "@/components/sections/PracticeAreas";
import About from "@/components/sections/About";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import BlogPreview from "@/components/sections/BlogPreview";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Reyes & Asociados | Estudio Jurídico — Buenos Aires",
  description:
    "Estudio jurídico boutique con más de 20 años de trayectoria. Especialistas en derecho laboral, civil, comercial y empresarial. Primera consulta sin cargo.",
  openGraph: {
    title: "Reyes & Asociados | Estudio Jurídico",
    description:
      "Soluciones jurídicas estratégicas para personas y empresas en Argentina. +20 años de trayectoria.",
    url: "https://reyesasociados.com.ar",
  },
};

export default function HomePage() {
  return (
    <MainLayout>
      <Hero />
      <Stats />
      <PracticeAreas />
      <About />
      <Team />
      <Testimonials />
      <FAQ />
      <BlogPreview />
      <CTABanner />
    </MainLayout>
  );
}

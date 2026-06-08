import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Scale, BarChart3, Building2, FileText, Gavel } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import { practiceAreas } from "@/data";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Briefcase, Scale, BarChart3, Building2, FileText, Gavel,
};

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios legales especializados: derecho laboral, civil, comercial, empresarial, contratos y litigios. Reyes & Asociados — Buenos Aires.",
};

export default function ServiciosPage() {
  return (
    <MainLayout>
      <PageHero
        title="Áreas de Práctica"
        subtitle="Cobertura integral de las principales ramas del derecho, con equipos especializados en cada área."
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreas.map((area) => {
              const Icon = iconMap[area.icon] ?? Briefcase;
              return (
                <Link
                  key={area.id}
                  href={`/servicios/${area.slug}`}
                  className="group block border border-border p-8 hover:border-accent hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="w-12 h-12 bg-surface flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h2 className="text-xl font-serif font-semibold text-primary mb-3 group-hover:text-accent transition-colors">
                    {area.title}
                  </h2>
                  <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-5">
                    {area.description}
                  </p>
                  <div className="flex items-center gap-2 text-accent text-sm font-medium font-sans">
                    Ver detalle
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </MainLayout>
  );
}

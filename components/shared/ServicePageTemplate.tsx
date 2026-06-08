import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle, Lightbulb, Star } from "lucide-react";
import type { PracticeArea } from "@/types";
import PageHero from "./PageHero";
import CTABanner from "@/components/sections/CTABanner";
import MainLayout from "@/components/layout/MainLayout";
import { WHATSAPP_URL } from "@/lib/utils";
import { practiceAreas } from "@/data";

interface ServicePageTemplateProps {
  area: PracticeArea;
}

export default function ServicePageTemplate({ area }: ServicePageTemplateProps) {
  const related = practiceAreas.filter((a) => a.id !== area.id).slice(0, 3);

  return (
    <MainLayout>
      <PageHero
        title={area.title}
        subtitle={area.description}
        badge="Área de práctica"
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: area.title, href: `/servicios/${area.slug}` },
        ]}
      />

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Problems */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-red-50 flex items-center justify-center">
                    <AlertTriangle size={18} className="text-red-500" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-primary">
                    Situaciones frecuentes
                  </h2>
                </div>
                <div className="divider-accent mb-6" />
                <ul className="space-y-3">
                  {area.problems.map((problem, i) => (
                    <li key={i} className="flex gap-3 text-sm font-sans text-muted-foreground leading-relaxed">
                      <span className="w-5 h-5 bg-red-50 text-red-400 flex items-center justify-center text-xs shrink-0 mt-0.5 font-medium">
                        {i + 1}
                      </span>
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solutions */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-accent/10 flex items-center justify-center">
                    <Lightbulb size={18} className="text-accent" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-primary">
                    Cómo podemos ayudarte
                  </h2>
                </div>
                <div className="divider-accent mb-6" />
                <ul className="space-y-3">
                  {area.solutions.map((solution, i) => (
                    <li key={i} className="flex gap-3 text-sm font-sans text-foreground leading-relaxed">
                      <CheckCircle2 size={17} className="text-accent shrink-0 mt-0.5" />
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-green-50 flex items-center justify-center">
                    <Star size={18} className="text-green-600" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-primary">
                    Por qué elegirnos
                  </h2>
                </div>
                <div className="divider-accent mb-6" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {area.benefits.map((benefit, i) => (
                    <div
                      key={i}
                      className="border border-border p-5 bg-surface"
                    >
                      <div className="w-6 h-0.5 bg-accent mb-3" />
                      <p className="text-sm font-sans text-foreground leading-relaxed font-medium">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* CTA Card */}
              <div className="bg-primary p-7 sticky top-24">
                <h3 className="font-serif text-xl font-bold text-white mb-3">
                  ¿Necesita asesoramiento?
                </h3>
                <p className="text-white/60 text-sm font-sans mb-6 leading-relaxed">
                  Consulte con nuestros especialistas. Primera reunión sin cargo.
                </p>
                <Link
                  href="/contacto"
                  className="btn-accent w-full justify-center mb-3 text-sm py-3"
                >
                  Consulta gratuita
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm text-white/70 border border-white/10 hover:border-white/30 hover:text-white transition-colors font-sans"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-green-400">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Escribir por WhatsApp
                </a>
              </div>

              {/* Related Services */}
              <div className="border border-border p-6">
                <h3 className="font-serif font-semibold text-primary text-base mb-4">
                  Otras áreas de práctica
                </h3>
                <ul className="space-y-2">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={`/servicios/${r.slug}`}
                        className="flex items-center justify-between text-sm font-sans text-muted-foreground hover:text-accent transition-colors py-1.5 group"
                      >
                        {r.title}
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title={`¿Tiene un caso de ${area.title.toLowerCase()}?`}
        subtitle="Cuéntenos su situación y nuestros especialistas le asesorarán sin compromiso."
      />
    </MainLayout>
  );
}

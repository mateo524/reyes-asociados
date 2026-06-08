import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import { teamMembers } from "@/data";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé la historia, valores y equipo de Reyes & Asociados. Más de 20 años de trayectoria jurídica en Argentina.",
};

const valores = [
  {
    title: "Excelencia técnica",
    description:
      "Formación continua y actualización permanente en cada rama del derecho. No nos conformamos con respuestas suficientes: buscamos las mejores.",
  },
  {
    title: "Compromiso real",
    description:
      "Cada caso es tratado con la dedicación que merece. Nos involucramos genuinamente en los objetivos de nuestros clientes.",
  },
  {
    title: "Transparencia",
    description:
      "Comunicación clara sobre honorarios, estrategia y probabilidades. Sin sorpresas ni letra chica.",
  },
  {
    title: "Agilidad",
    description:
      "Sabemos que el tiempo tiene valor en los asuntos legales. Respondemos con rapidez y tomamos decisiones con criterio.",
  },
];

export default function NosotrosPage() {
  return (
    <MainLayout>
      <PageHero
        title="Sobre Reyes & Asociados"
        subtitle="Un estudio fundado con convicción: que el derecho bien ejercido transforma realidades."
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
        ]}
      />

      {/* Historia */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="divider-accent mb-5" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6 leading-tight">
                Nuestra historia
              </h2>
              <div className="space-y-4 text-muted-foreground font-sans leading-relaxed">
                <p>
                  Reyes & Asociados nació en 2004 de la mano del Dr. Alejandro Reyes, con una visión clara: construir un estudio jurídico que combinara el rigor técnico de las grandes firmas con el trato cercano y personalizado de un estudio boutique.
                </p>
                <p>
                  Con el tiempo, se fueron sumando profesionales de primer nivel, cada uno con especialización profunda en su área. Hoy somos un equipo de cuatro socios y varios colaboradores, con presencia en fueros nacionales y provinciales.
                </p>
                <p>
                  Hemos asesorado a más de 500 clientes entre empresas nacionales e internacionales, pymes, emprendedores y particulares. Cada caso nos dejó aprendizajes que alimentan nuestra práctica cotidiana.
                </p>
                <p>
                  Miramos el futuro con el mismo espíritu con el que comenzamos: curiosidad, compromiso y convicción de que el derecho bien ejercido hace la diferencia.
                </p>
              </div>
            </div>
            <div>
              {/* Misión y Visión */}
              <div className="space-y-6">
                <div className="bg-surface border border-border p-7">
                  <div className="text-accent text-xs font-semibold tracking-widest uppercase font-sans mb-3">
                    Misión
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-3">
                    Defender derechos con excelencia
                  </h3>
                  <p className="text-muted-foreground text-sm font-sans leading-relaxed">
                    Brindar asesoramiento jurídico de la más alta calidad, anticipando riesgos, resolviendo conflictos y protegiendo los intereses de nuestros clientes con rigor, ética y compromiso.
                  </p>
                </div>
                <div className="bg-primary p-7">
                  <div className="text-accent text-xs font-semibold tracking-widest uppercase font-sans mb-3">
                    Visión
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-3">
                    Ser el estudio de referencia
                  </h3>
                  <p className="text-white/60 text-sm font-sans leading-relaxed">
                    Consolidarnos como el estudio jurídico de confianza para empresas y personas que buscan asesoramiento estratégico, con impacto real en sus decisiones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="divider-accent mx-auto mb-5" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Nuestros Valores
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valores.map((v, i) => (
              <div key={i} className="bg-white border border-border p-7">
                <div className="divider-accent mb-5" />
                <h3 className="font-serif font-semibold text-primary text-lg mb-3">
                  {v.title}
                </h3>
                <p className="text-muted-foreground text-sm font-sans leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="divider-accent mx-auto mb-5" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              El Equipo
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed">
              Profesionales comprometidos con la excelencia y la actualización permanente.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="group">
                <div className="relative bg-surface aspect-[3/4] mb-5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl font-serif font-bold text-primary/15">
                      {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                </div>
                <h3 className="font-serif font-semibold text-primary text-lg">
                  {member.name}
                </h3>
                <p className="text-accent text-sm font-medium font-sans mb-2">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-xs font-sans leading-relaxed mb-3 line-clamp-3">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="text-xs bg-surface text-muted-foreground px-2.5 py-1 font-sans border border-border"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="¿Quiere trabajar con nosotros?"
        subtitle="Cuéntenos su caso. Estamos listos para ayudarlo."
      />
    </MainLayout>
  );
}

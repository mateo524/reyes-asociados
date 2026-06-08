"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const differentiators = [
  "Equipo interdisciplinario con especialización profunda en cada área",
  "Comunicación directa con el abogado responsable de su caso",
  "Estrategia jurídica clara y adaptada a cada situación",
  "Honorarios transparentes y proporcionales al resultado",
  "Cobertura en fueros nacionales y provinciales",
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-surface" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative bg-primary aspect-[4/5] max-w-md">
              {/* Decorative elements */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="border-t border-accent/40 pt-6">
                  <div className="text-accent text-sm font-sans tracking-widest uppercase mb-3">
                    Desde 2004
                  </div>
                  <div className="text-white font-serif text-2xl font-bold leading-snug">
                    Más de 20 años construyendo confianza.
                  </div>
                </div>
              </div>
              {/* Pattern overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 20px,
                    rgba(200,169,107,0.3) 20px,
                    rgba(200,169,107,0.3) 21px
                  )`,
                }}
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-accent p-6 max-w-xs shadow-xl">
              <div className="text-primary text-3xl font-serif font-bold">+500</div>
              <div className="text-primary/70 text-sm font-sans mt-1">
                clientes que confiaron en nosotros
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="divider-accent mb-5" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-5 leading-tight">
              Un estudio jurídico con visión estratégica
            </h2>
            <p className="text-muted-foreground text-lg font-sans leading-relaxed mb-5">
              Reyes & Asociados es un estudio jurídico boutique con sede en Buenos Aires, especializado en brindar asesoramiento legal de excelencia a empresas y particulares.
            </p>
            <p className="text-muted-foreground font-sans leading-relaxed mb-8">
              Nos diferenciamos por un enfoque estratégico: no solo resolvemos problemas legales, anticipamos riesgos y construimos soluciones duraderas. Cada caso recibe la atención que merece.
            </p>

            <ul className="space-y-3 mb-10">
              {differentiators.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  className="flex gap-3 text-sm font-sans text-foreground"
                >
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  {item}
                </motion.li>
              ))}
            </ul>

            <Link href="/nosotros" className="btn-outline">
              Conocer el estudio
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

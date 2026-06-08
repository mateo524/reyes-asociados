"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Scale, BarChart3, Building2, FileText, Gavel } from "lucide-react";
import { practiceAreas } from "@/data";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Briefcase,
  Scale,
  BarChart3,
  Building2,
  FileText,
  Gavel,
};

export default function PracticeAreas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <div className="divider-accent mb-5" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-4">
            Áreas de Práctica
          </h2>
          <p className="text-muted-foreground text-lg font-sans leading-relaxed">
            Cobertura integral de las principales ramas del derecho, con equipos especializados y trayectoria comprobada en cada área.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area, i) => {
            const Icon = iconMap[area.icon] ?? Briefcase;
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link
                  href={`/servicios/${area.slug}`}
                  className="group block h-full border border-border p-7 hover:border-accent hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-11 h-11 bg-surface flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                      <Icon size={20} className="text-accent" />
                    </div>
                    <h3 className="text-lg font-serif font-semibold text-primary leading-tight pt-1.5">
                      {area.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-5 line-clamp-3">
                    {area.description}
                  </p>
                  <div className="flex items-center gap-2 text-accent text-sm font-medium font-sans">
                    Ver más
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

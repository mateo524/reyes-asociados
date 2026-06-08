"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PHONE, WHATSAPP_URL } from "@/lib/utils";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = "¿Necesita asesoramiento legal?",
  subtitle = "La primera consulta es sin cargo. Cuéntenos su caso y le explicamos cómo podemos ayudarlo.",
}: CTABannerProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 bg-accent" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-4 leading-tight">
            {title}
          </h2>
          <p className="text-primary/70 font-sans text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contacto" className="btn-primary">
              Solicitar consulta gratuita
              <ArrowRight size={16} />
            </Link>
            <a
              href={`tel:${PHONE}`}
              className="btn-outline flex items-center gap-2"
            >
              <Phone size={16} />
              Llamar ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

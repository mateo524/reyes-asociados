"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="divider-accent mb-5" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-5 leading-tight">
              Preguntas frecuentes
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed mb-8">
              Estas son las consultas que más recibimos. Si tu pregunta no está aquí, no dudes en contactarnos.
            </p>
            <div className="bg-surface border border-border p-6">
              <p className="text-sm font-sans text-muted-foreground mb-1">¿Tenés otra pregunta?</p>
              <p className="font-serif font-semibold text-primary mb-4">
                Te respondemos en 24 horas hábiles
              </p>
              <a
                href="/contacto"
                className="btn-primary text-sm py-2.5 px-5"
              >
                Hacer una consulta
              </a>
            </div>
          </motion.div>

          {/* Right: Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-0 border-t border-border"
          >
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-border">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left gap-4"
                  aria-expanded={open === i}
                >
                  <span className="font-serif font-semibold text-primary text-base leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      "shrink-0 text-accent transition-transform duration-300",
                      open === i ? "rotate-180" : ""
                    )}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 text-sm font-sans text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

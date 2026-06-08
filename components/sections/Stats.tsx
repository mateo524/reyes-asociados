"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { stats } from "@/data";

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-primary py-16 md:py-20" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-primary p-8 text-center"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="text-white font-semibold text-sm mb-1 font-sans">
                {stat.label}
              </div>
              {stat.description && (
                <div className="text-white/40 text-xs font-sans leading-relaxed">
                  {stat.description}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

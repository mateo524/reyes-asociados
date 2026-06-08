"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { teamMembers } from "@/data";

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="divider-accent mx-auto mb-5" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-4">
            Nuestro Equipo
          </h2>
          <p className="text-muted-foreground text-lg font-sans leading-relaxed">
            Profesionales comprometidos, con trayectoria reconocida y especialización en cada área del derecho.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              {/* Photo placeholder */}
              <div className="relative bg-surface aspect-[3/4] mb-5 overflow-hidden">
                <div className="absolute inset-0 flex items-end p-0">
                  <div className="w-full bg-gradient-to-t from-primary/90 to-transparent p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white/80 text-xs font-sans leading-relaxed line-clamp-4">
                      {member.bio}
                    </p>
                  </div>
                </div>
                {/* Initials */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-serif font-bold text-primary/20">
                    {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      aria-label={`LinkedIn de ${member.name}`}
                      className="w-8 h-8 bg-white flex items-center justify-center text-primary hover:text-accent transition-colors"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                    </a>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-serif font-semibold text-primary text-lg leading-tight">
                  {member.name}
                </h3>
                <p className="text-accent text-sm font-medium font-sans mb-3">
                  {member.role}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="text-xs bg-surface text-muted-foreground px-2.5 py-1 font-sans"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

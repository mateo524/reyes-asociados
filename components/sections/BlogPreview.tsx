"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { blogPosts } from "@/data";
import { formatDate } from "@/lib/utils";

export default function BlogPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const featured = blogPosts.slice(0, 3);

  return (
    <section className="section-padding bg-surface" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="divider-accent mb-5" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-3">
              Blog Legal
            </h2>
            <p className="text-muted-foreground font-sans">
              Información actualizada para tomar mejores decisiones.
            </p>
          </div>
          <Link
            href="/blog"
            className="flex items-center gap-2 text-accent font-medium text-sm font-sans hover:gap-3 transition-all shrink-0"
          >
            Ver todos los artículos
            <ArrowRight size={15} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full bg-white border border-border hover:border-accent/40 hover:shadow-md transition-all duration-300"
              >
                {/* Image placeholder */}
                <div className="aspect-video bg-primary/5 flex items-center justify-center">
                  <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 font-sans">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-semibold text-primary text-lg leading-snug mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground font-sans">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User size={12} />
                      {post.author.split(" ")[1]}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

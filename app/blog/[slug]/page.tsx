import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, User, ArrowLeft, ArrowRight } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import CTABanner from "@/components/sections/CTABanner";
import { blogPosts } from "@/data";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3);

  return (
    <MainLayout>
      {/* Article Hero */}
      <section className="relative bg-primary pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
        <div className="container-custom relative z-10">
          <nav className="flex items-center gap-1.5 text-xs text-white/40 font-sans mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Inicio</Link>
            <span>›</span>
            <Link href="/blog" className="hover:text-white/70 transition-colors">Blog</Link>
            <span>›</span>
            <span className="text-white/70 truncate max-w-xs">{post.title}</span>
          </nav>
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="text-accent text-xs font-medium tracking-widest uppercase font-sans">
              {post.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-5 leading-tight max-w-3xl">
            {post.title}
          </h1>
          <div className="flex items-center gap-5 text-sm text-white/50 font-sans">
            <span className="flex items-center gap-2">
              <User size={14} />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={14} />
              {formatDate(post.date)}
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-6 font-medium">
                  {post.excerpt}
                </p>
                <div className="text-muted-foreground font-sans leading-relaxed space-y-4">
                  <p>
                    Este artículo está preparado para recibir el contenido editorial del equipo de Reyes & Asociados. Aquí se desarrollará el tema en profundidad, con análisis jurídico actualizado, ejemplos prácticos y orientación para el lector.
                  </p>
                  <p>
                    La estructura del artículo contempla: introducción al tema, desarrollo del marco normativo vigente, casos jurisprudenciales relevantes, implicancias prácticas para empresas y particulares, y recomendaciones finales.
                  </p>
                  <p>
                    Para obtener asesoramiento específico sobre su caso, no dude en contactarnos. La primera consulta es sin cargo.
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-border">
                <Link
                  href="/blog"
                  className="flex items-center gap-2 text-sm font-medium font-sans text-primary hover:text-accent transition-colors"
                >
                  <ArrowLeft size={15} />
                  Volver al Blog
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Author */}
              <div className="border border-border p-6">
                <h3 className="font-serif font-semibold text-primary text-base mb-4">
                  Sobre el autor
                </h3>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-surface flex items-center justify-center shrink-0">
                    <span className="font-serif font-bold text-primary/30 text-lg">
                      {post.author.split(" ").slice(-1)[0][0]}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-primary font-sans">{post.author}</div>
                    <div className="text-xs text-muted-foreground font-sans">Reyes & Asociados</div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-accent p-6">
                <h3 className="font-serif font-semibold text-primary text-base mb-2">
                  ¿Tiene dudas sobre este tema?
                </h3>
                <p className="text-primary/70 text-sm font-sans mb-4 leading-relaxed">
                  Consúltenos. Primera reunión sin cargo.
                </p>
                <Link
                  href="/contacto"
                  className="btn-primary text-sm py-2.5 w-full justify-center"
                >
                  Consultar ahora
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Related */}
              {related.length > 0 && (
                <div className="border border-border p-6">
                  <h3 className="font-serif font-semibold text-primary text-base mb-4">
                    Artículos relacionados
                  </h3>
                  <ul className="space-y-4">
                    {related.map((r) => (
                      <li key={r.id}>
                        <Link
                          href={`/blog/${r.slug}`}
                          className="block group"
                        >
                          <span className="text-xs text-accent font-sans">{r.category}</span>
                          <p className="text-sm font-serif font-medium text-primary group-hover:text-accent transition-colors leading-snug mt-0.5">
                            {r.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </MainLayout>
  );
}

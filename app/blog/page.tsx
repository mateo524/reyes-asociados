import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, User, ArrowRight, Search } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import PageHero from "@/components/shared/PageHero";
import { blogPosts } from "@/data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog Legal",
  description:
    "Artículos, novedades y análisis jurídico del equipo de Reyes & Asociados. Información legal actualizada para personas y empresas.",
};

const categories = [
  "Todos",
  "Derecho Laboral",
  "Derecho Empresarial",
  "Contratos",
  "Litigios",
  "Derecho Civil",
];

export default function BlogPage() {
  const featured = blogPosts.filter((p) => p.featured);
  const rest = blogPosts.filter((p) => !p.featured);

  return (
    <MainLayout>
      <PageHero
        title="Blog Legal"
        subtitle="Información jurídica actualizada para tomar mejores decisiones."
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Search bar */}
          <div className="max-w-lg mb-10">
            <div className="relative">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Buscar artículos..."
                className="w-full border border-border pl-11 pr-4 py-3 text-sm font-sans text-primary placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors bg-white"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 text-sm font-sans font-medium border border-border hover:border-accent hover:text-accent transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured posts */}
          {featured.length > 0 && (
            <div className="mb-14">
              <h2 className="font-serif text-2xl font-bold text-primary mb-7">
                Artículos destacados
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featured.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group block border border-border hover:border-accent/40 hover:shadow-md transition-all duration-300"
                  >
                    <div className="aspect-video bg-surface flex items-center justify-center">
                      <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 font-sans">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-7">
                      <h3 className="font-serif font-semibold text-primary text-xl leading-snug mb-3 group-hover:text-accent transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-5">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground font-sans">
                          <span className="flex items-center gap-1.5">
                            <Calendar size={12} />
                            {formatDate(post.date)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <User size={12} />
                            {post.author}
                          </span>
                        </div>
                        <ArrowRight
                          size={15}
                          className="text-accent group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* All posts */}
          <h2 className="font-serif text-2xl font-bold text-primary mb-7">
            Todos los artículos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block bg-white border border-border hover:border-accent/40 hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-video bg-surface flex items-center justify-center">
                  <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 font-sans">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-semibold text-primary text-base leading-snug mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground font-sans">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {formatDate(post.date)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

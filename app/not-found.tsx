import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";

export default function NotFound() {
  return (
    <MainLayout>
      <section className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-accent text-8xl font-serif font-bold mb-4">404</div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Página no encontrada
          </h1>
          <p className="text-white/60 font-sans text-lg mb-8 max-w-md mx-auto leading-relaxed">
            La página que busca no existe o fue movida. Le invitamos a volver al inicio.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/" className="btn-accent">
              <Home size={16} />
              Ir al inicio
            </Link>
            <Link href="/contacto" className="btn-outline-white">
              Contactarnos
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

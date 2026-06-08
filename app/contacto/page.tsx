import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/shared/ContactForm";
import { PHONE, EMAIL, ADDRESS, MAPS_URL, WHATSAPP_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacte a Reyes & Asociados. Primera consulta sin cargo. Teléfono, WhatsApp, email y oficina en Buenos Aires.",
};

const contactInfo = [
  {
    icon: Phone,
    label: "Teléfono",
    value: PHONE,
    href: `tel:${PHONE}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: MapPin,
    label: "Dirección",
    value: ADDRESS,
    href: MAPS_URL,
    external: true,
  },
  {
    icon: Clock,
    label: "Horario de atención",
    value: "Lunes a viernes, 9:00 a 18:00 hs",
    href: null,
  },
];

export default function ContactoPage() {
  return (
    <MainLayout>
      <PageHero
        title="Contacto"
        subtitle="Primera consulta sin cargo. Cuéntenos su caso y le respondemos en 24 horas hábiles."
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Contacto", href: "/contacto" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="divider-accent mb-5" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2">
                Envienos su consulta
              </h2>
              <p className="text-muted-foreground font-sans mb-8">
                Complete el formulario y nos pondremos en contacto a la brevedad.
              </p>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Contact info */}
              <div>
                <h3 className="font-serif font-semibold text-primary text-lg mb-5">
                  Información de contacto
                </h3>
                <ul className="space-y-5">
                  {contactInfo.map((item) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex gap-4">
                        <div className="w-10 h-10 bg-surface flex items-center justify-center shrink-0">
                          <Icon size={17} className="text-accent" />
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground font-sans mb-0.5">
                            {item.label}
                          </div>
                          <div className="text-sm font-medium font-sans text-primary">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    );

                    if (item.href) {
                      return (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noopener noreferrer" : undefined}
                            className="hover:opacity-80 transition-opacity block"
                          >
                            {content}
                          </a>
                        </li>
                      );
                    }
                    return <li key={item.label}>{content}</li>;
                  })}
                </ul>
              </div>

              {/* WhatsApp */}
              <div className="bg-primary p-6">
                <h3 className="font-serif font-semibold text-white text-base mb-2">
                  ¿Prefiere WhatsApp?
                </h3>
                <p className="text-white/60 text-sm font-sans mb-4 leading-relaxed">
                  Escríbanos directamente y le respondemos a la brevedad.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 text-sm font-medium font-sans transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-14 border border-border">
            <div className="aspect-video bg-surface flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-accent mx-auto mb-3" />
                <p className="font-serif font-semibold text-primary">{ADDRESS}</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent text-sm font-sans hover:underline mt-2 block"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

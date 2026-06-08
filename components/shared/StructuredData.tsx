import { PHONE, EMAIL, ADDRESS } from "@/lib/utils";

export function LegalServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Reyes & Asociados",
    description:
      "Estudio jurídico boutique con más de 20 años de trayectoria. Especialistas en derecho laboral, civil, comercial y empresarial.",
    url: "https://reyesasociados.com.ar",
    telephone: PHONE,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Corrientes 1234, Piso 8",
      addressLocality: "Buenos Aires",
      addressRegion: "CABA",
      addressCountry: "AR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "Argentina",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios Jurídicos",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Derecho Laboral" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Derecho Civil" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Derecho Comercial" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Derecho Empresarial" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Contratos" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Litigios" } },
      ],
    },
    sameAs: [],
    priceRange: "$$",
    founder: {
      "@type": "Person",
      name: "Dr. Alejandro Reyes",
    },
    foundingDate: "2004",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Reyes & Asociados",
    url: "https://reyesasociados.com.ar",
    logo: "https://reyesasociados.com.ar/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE,
      contactType: "customer service",
      availableLanguage: "Spanish",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface FAQSchemaProps {
  faqs: Array<{ question: string; answer: string }>;
}

export function FAQSchema({ faqs }: FAQSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

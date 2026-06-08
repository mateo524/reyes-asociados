import type { Metadata } from "next";
import { practiceAreas } from "@/data";
import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

const area = practiceAreas.find((a) => a.id === "contratos")!;

export const metadata: Metadata = {
  title: "Contratos",
  description:
    "Redacción, revisión y negociación de contratos comerciales, laborales y civiles. Proteja sus intereses con asesoramiento jurídico especializado.",
};

export default function ContratosPage() {
  return <ServicePageTemplate area={area} />;
}

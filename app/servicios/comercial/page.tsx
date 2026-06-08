import type { Metadata } from "next";
import { practiceAreas } from "@/data";
import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

const area = practiceAreas.find((a) => a.id === "comercial")!;

export const metadata: Metadata = {
  title: "Derecho Comercial",
  description:
    "Especialistas en derecho comercial: contratos, recupero de deudas, conflictos societarios, concursos. Estudio jurídico en Buenos Aires.",
};

export default function ComercialPage() {
  return <ServicePageTemplate area={area} />;
}

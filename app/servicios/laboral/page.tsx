import type { Metadata } from "next";
import { practiceAreas } from "@/data";
import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

const area = practiceAreas.find((a) => a.id === "laboral")!;

export const metadata: Metadata = {
  title: "Derecho Laboral",
  description:
    "Especialistas en derecho laboral en Buenos Aires. Despidos, accidentes de trabajo, conflictos laborales, negociación colectiva. Primera consulta gratuita.",
  openGraph: {
    title: "Derecho Laboral | Reyes & Asociados",
    description: "Defensa de trabajadores y asesoramiento a empresas en todas las materias laborales.",
  },
};

export default function LaboralPage() {
  return <ServicePageTemplate area={area} />;
}

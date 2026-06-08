import type { Metadata } from "next";
import { practiceAreas } from "@/data";
import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

const area = practiceAreas.find((a) => a.id === "empresarial")!;

export const metadata: Metadata = {
  title: "Derecho Empresarial",
  description:
    "Asesoramiento legal estratégico para empresas: constitución de sociedades, compliance, M&A, gobierno corporativo. Reyes & Asociados.",
};

export default function EmpresarialPage() {
  return <ServicePageTemplate area={area} />;
}

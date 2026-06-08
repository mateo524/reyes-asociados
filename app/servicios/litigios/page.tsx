import type { Metadata } from "next";
import { practiceAreas } from "@/data";
import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

const area = practiceAreas.find((a) => a.id === "litigios")!;

export const metadata: Metadata = {
  title: "Litigios",
  description:
    "Representación en litigios civiles, comerciales y laborales. Estrategia sólida en todas las instancias judiciales. Estudio jurídico Buenos Aires.",
};

export default function LitigiosPage() {
  return <ServicePageTemplate area={area} />;
}

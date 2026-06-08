import type { Metadata } from "next";
import { practiceAreas } from "@/data";
import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

const area = practiceAreas.find((a) => a.id === "civil")!;

export const metadata: Metadata = {
  title: "Derecho Civil",
  description:
    "Asesoramiento en derecho civil: familia, sucesiones, daños y perjuicios, obligaciones. Estudio jurídico en Buenos Aires.",
};

export default function CivilPage() {
  return <ServicePageTemplate area={area} />;
}

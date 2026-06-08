import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const WHATSAPP_NUMBER = "5491112345678";
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola, me comunico desde el sitio web de Reyes & Asociados. Quisiera solicitar una consulta."
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const PHONE = "+54 11 1234-5678";
export const EMAIL = "consultas@reyesasociados.com.ar";
export const ADDRESS = "Av. Corrientes 1234, Piso 8, Ciudad Autónoma de Buenos Aires";
export const MAPS_URL = "https://maps.google.com/?q=Av.+Corrientes+1234+Buenos+Aires";


"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { practiceAreas } from "@/data";

interface FormState {
  name: string;
  email: string;
  phone: string;
  area: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    area: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle2 size={48} className="text-accent mb-4" />
        <h3 className="font-serif text-2xl font-bold text-primary mb-2">
          ¡Consulta recibida!
        </h3>
        <p className="text-muted-foreground font-sans max-w-sm">
          Nos pondremos en contacto con usted dentro de las próximas 24 horas hábiles.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium font-sans text-primary mb-1.5">
            Nombre completo <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Juan García"
            className="w-full border border-border px-4 py-3 text-sm font-sans text-primary placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors bg-white"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium font-sans text-primary mb-1.5">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="juan@empresa.com"
            className="w-full border border-border px-4 py-3 text-sm font-sans text-primary placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium font-sans text-primary mb-1.5">
            Teléfono
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+54 11 1234-5678"
            className="w-full border border-border px-4 py-3 text-sm font-sans text-primary placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors bg-white"
          />
        </div>
        <div>
          <label htmlFor="area" className="block text-sm font-medium font-sans text-primary mb-1.5">
            Área de consulta
          </label>
          <select
            id="area"
            name="area"
            value={form.area}
            onChange={handleChange}
            className="w-full border border-border px-4 py-3 text-sm font-sans text-primary focus:outline-none focus:border-accent transition-colors bg-white appearance-none cursor-pointer"
          >
            <option value="">Seleccionar área</option>
            {practiceAreas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.title}
              </option>
            ))}
            <option value="otro">Otro</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium font-sans text-primary mb-1.5">
          Descripción del caso <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Cuéntenos brevemente su situación..."
          className="w-full border border-border px-4 py-3 text-sm font-sans text-primary placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors bg-white resize-none"
        />
      </div>

      <p className="text-xs text-muted-foreground font-sans">
        Sus datos son confidenciales y no serán compartidos con terceros. Al enviar este formulario acepta nuestra política de privacidad.
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "btn-primary w-full justify-center py-4",
          status === "submitting" ? "opacity-70 cursor-not-allowed" : ""
        )}
      >
        {status === "submitting" ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            Enviar consulta
            <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
}

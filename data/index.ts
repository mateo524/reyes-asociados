import type { NavItem, PracticeArea, TeamMember, Testimonial, BlogPost, Stat, FAQ } from "@/types";

export const navItems: NavItem[] = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      { label: "Derecho Laboral", href: "/servicios/laboral" },
      { label: "Derecho Civil", href: "/servicios/civil" },
      { label: "Derecho Comercial", href: "/servicios/comercial" },
      { label: "Derecho Empresarial", href: "/servicios/empresarial" },
      { label: "Contratos", href: "/servicios/contratos" },
      { label: "Litigios", href: "/servicios/litigios" },
    ],
  },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

export const practiceAreas: PracticeArea[] = [
  {
    id: "laboral",
    title: "Derecho Laboral",
    slug: "laboral",
    description:
      "Defendemos los derechos de trabajadores y empresas en todo tipo de conflictos laborales, desde despidos hasta negociaciones colectivas.",
    icon: "Briefcase",
    color: "#C8A96B",
    problems: [
      "Despidos sin causa o con causa disputada",
      "Accidentes de trabajo y enfermedades laborales",
      "Incumplimiento de convenios colectivos",
      "Discriminación y acoso laboral",
      "Deudas salariales y horas extra impagas",
    ],
    solutions: [
      "Representación en sede judicial y administrativa",
      "Negociación de acuerdos extrajudiciales",
      "Asesoramiento preventivo a empresas",
      "Defensa ante el SECLO y Ministerio de Trabajo",
    ],
    benefits: [
      "Resolución ágil de conflictos",
      "Máxima indemnización posible",
      "Asesoramiento permanente a tu empresa",
      "Experiencia en todos los fueros laborales",
    ],
  },
  {
    id: "civil",
    title: "Derecho Civil",
    slug: "civil",
    description:
      "Protegemos tus derechos en todas las relaciones civiles: familia, sucesiones, daños y perjuicios, y responsabilidad civil.",
    icon: "Scale",
    color: "#0F172A",
    problems: [
      "Divorcios y separaciones complejas",
      "Disputas sucesorias y herencias",
      "Reclamos por daños y perjuicios",
      "Conflictos entre vecinos y propiedades",
      "Incumplimiento de obligaciones civiles",
    ],
    solutions: [
      "Mediación y resolución alternativa",
      "Litigios civiles en todas las instancias",
      "Gestión integral de sucesiones",
      "Acuerdos de división de bienes",
    ],
    benefits: [
      "Proceso transparente y comunicación constante",
      "Soluciones negociadas cuando es posible",
      "Representación firme cuando es necesario",
      "Honorarios claros desde el inicio",
    ],
  },
  {
    id: "comercial",
    title: "Derecho Comercial",
    slug: "comercial",
    description:
      "Acompañamos a empresas y comerciantes en todos los aspectos del derecho mercantil, desde contratos hasta recuperos de deudas.",
    icon: "BarChart3",
    color: "#1E293B",
    problems: [
      "Incumplimiento de contratos comerciales",
      "Deudas impagas y recupero de créditos",
      "Conflictos entre socios comerciales",
      "Quiebras y concursos de acreedores",
      "Disputas sobre marcas y propiedad intelectual",
    ],
    solutions: [
      "Cobros ejecutivos y juicios ordinarios",
      "Negociación de reestructuración de deudas",
      "Representación en procesos concursales",
      "Redacción y revisión de contratos",
    ],
    benefits: [
      "Recupero efectivo de deudas",
      "Protección de tu patrimonio empresarial",
      "Asesoramiento integral para comerciantes",
      "Red de colaboradores especializados",
    ],
  },
  {
    id: "empresarial",
    title: "Derecho Empresarial",
    slug: "empresarial",
    description:
      "Asesoramiento legal estratégico para empresas en todas las etapas: constitución, operación, crecimiento y reestructuración.",
    icon: "Building2",
    color: "#C8A96B",
    problems: [
      "Necesidad de estructura jurídica adecuada",
      "Riesgos legales en operaciones diarias",
      "Conflictos societarios y de gobierno",
      "Cumplimiento normativo (compliance)",
      "Fusiones, adquisiciones y reorganizaciones",
    ],
    solutions: [
      "Constitución y reestructuración de sociedades",
      "Auditorías legales (due diligence)",
      "Programas de compliance empresarial",
      "Asesoramiento legal permanente (retainer)",
    ],
    benefits: [
      "Prevención de conflictos costosos",
      "Decisiones empresariales con respaldo legal",
      "Interlocutor único para todos sus temas legales",
      "Disponibilidad y respuesta ágil",
    ],
  },
  {
    id: "contratos",
    title: "Contratos",
    slug: "contratos",
    description:
      "Redactamos, revisamos y negociamos toda clase de contratos para proteger tus intereses y minimizar riesgos legales.",
    icon: "FileText",
    color: "#0F172A",
    problems: [
      "Contratos redactados sin asistencia legal",
      "Cláusulas abusivas o desequilibradas",
      "Incumplimientos contractuales",
      "Falta de protección ante imprevistos",
      "Contratos en idiomas extranjeros",
    ],
    solutions: [
      "Redacción de contratos a medida",
      "Revisión y optimización de contratos existentes",
      "Negociación de términos y condiciones",
      "Gestión de incumplimientos y penalidades",
    ],
    benefits: [
      "Protección total de tus intereses",
      "Lenguaje claro y comprensible",
      "Anticipación de escenarios conflictivos",
      "Contratos ejecutables y robustos",
    ],
  },
  {
    id: "litigios",
    title: "Litigios",
    slug: "litigios",
    description:
      "Representación sólida y estratégica en todas las instancias judiciales, con foco en resultados concretos para nuestros clientes.",
    icon: "Gavel",
    color: "#1E293B",
    problems: [
      "Juicios en curso sin representación adecuada",
      "Necesidad de iniciar acciones judiciales",
      "Sentencias desfavorables a apelar",
      "Ejecución de sentencias y cobros",
      "Medidas cautelares urgentes",
    ],
    solutions: [
      "Estrategia litigiosa integral desde el inicio",
      "Representación en todas las instancias",
      "Recursos y apelaciones",
      "Ejecución de sentencias favorables",
    ],
    benefits: [
      "Estrategia clara y comunicación constante",
      "Equipo con amplia experiencia litigiosa",
      "Presencia en fueros nacionales y provinciales",
      "Honorarios transparentes y competitivos",
    ],
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Dr. Alejandro Reyes",
    role: "Socio Fundador",
    bio: "Con más de 20 años de trayectoria en el ejercicio del derecho, el Dr. Reyes fundó el estudio con el objetivo de brindar asesoramiento jurídico de excelencia. Especialista en derecho comercial y empresarial, ha representado a importantes compañías nacionales e internacionales.",
    specialties: ["Derecho Comercial", "Derecho Empresarial", "Contratos"],
  },
  {
    id: "2",
    name: "Dra. Valentina Suárez",
    role: "Socia",
    bio: "Especialista en derecho laboral con más de 15 años de experiencia. La Dra. Suárez ha gestionado exitosamente cientos de casos laborales tanto para trabajadores como para empleadores, con un profundo conocimiento de la jurisprudencia nacional.",
    specialties: ["Derecho Laboral", "Negociación Colectiva", "Compliance"],
  },
  {
    id: "3",
    name: "Dr. Martín Córdoba",
    role: "Socio",
    bio: "Reconocido litigante con sólida formación en derecho civil y penal. El Dr. Córdoba se destaca por su capacidad estratégica en situaciones de conflicto complejo y su historial de sentencias favorables en todas las instancias.",
    specialties: ["Litigios", "Derecho Civil", "Derecho Penal Económico"],
  },
  {
    id: "4",
    name: "Dra. Carolina Méndez",
    role: "Abogada Senior",
    bio: "Especialista en contratos nacionales e internacionales. La Dra. Méndez cuenta con posgrado en derecho de los negocios y ha asesorado en operaciones de M&A y financiamiento estructurado.",
    specialties: ["Contratos", "M&A", "Financiamiento"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Roberto Fernández",
    role: "CEO",
    company: "Grupo Industrial RF",
    content:
      "Reyes & Asociados nos acompañó en una reestructuración societaria compleja. Su profesionalismo, claridad y capacidad de respuesta fueron determinantes para el éxito de la operación. Los recomiendo ampliamente.",
    rating: 5,
  },
  {
    id: "2",
    name: "María Laura Gómez",
    role: "Gerente de RRHH",
    company: "TechBA",
    content:
      "Trabajamos con el estudio para gestionar un conflicto laboral delicado. La Dra. Suárez nos guió con criterio y prudencia, logrando un acuerdo que protegió a ambas partes. Excelente servicio.",
    rating: 5,
  },
  {
    id: "3",
    name: "Carlos Moreno",
    role: "Empresario independiente",
    content:
      "Tuve un juicio civil complicado que arrastraba hace años. El Dr. Córdoba tomó el caso, lo estudió en profundidad y lo resolvió en tiempo récord. Un equipo comprometido y muy competente.",
    rating: 5,
  },
  {
    id: "4",
    name: "Ana Belén Torres",
    role: "Directora",
    company: "Constructora Torres",
    content:
      "Su asesoramiento en contratos de obra nos salvó de problemas serios. Ahora trabajamos con ellos de forma permanente y es invaluable tener respaldo legal en todas las decisiones de la empresa.",
    rating: 5,
  },
  {
    id: "5",
    name: "Diego Villanueva",
    role: "Trabajador",
    content:
      "Fui despedido injustamente y no sabía a quién recurrir. Reyes & Asociados me orientó desde el primer momento, explicó todo con claridad y logró una indemnización justa para mí. Eternamente agradecido.",
    rating: 5,
  },
];

export const stats: Stat[] = [
  { value: "+20", label: "Años de experiencia", description: "Trayectoria consolidada en el ejercicio del derecho" },
  { value: "+500", label: "Clientes asesorados", description: "Empresas y personas que confiaron en nosotros" },
  { value: "+1.200", label: "Casos gestionados", description: "Con resultados exitosos en todas las áreas" },
  { value: "6", label: "Especialidades", description: "Cobertura integral de las principales áreas legales" },
];

export const faqs: FAQ[] = [
  {
    question: "¿Cuánto cuesta una consulta inicial?",
    answer:
      "Ofrecemos una primera consulta sin cargo para evaluar tu caso. En esa reunión analizamos la situación, te explicamos las opciones disponibles y te presentamos una propuesta de honorarios clara y transparente.",
  },
  {
    question: "¿Cuánto tiempo tarda un juicio laboral?",
    answer:
      "En la Ciudad de Buenos Aires, un juicio laboral puede durar entre 2 y 4 años dependiendo de la complejidad del caso. Sin embargo, muchos conflictos se resuelven antes mediante acuerdos extrajudiciales, lo que puede reducir significativamente los tiempos.",
  },
  {
    question: "¿Trabajan con honorarios a éxito?",
    answer:
      "Sí, en determinadas materias como reclamos laborales o acciones de daños y perjuicios trabajamos bajo modalidad de honorarios a éxito (pacto de cuota litis), donde los honorarios se abonan únicamente si se obtiene un resultado favorable.",
  },
  {
    question: "¿Atienden clientes de todo el país?",
    answer:
      "Tenemos sede en Buenos Aires pero atendemos clientes de todo el país. Para casos en otras provincias, contamos con una red de abogados colaboradores de confianza. También realizamos consultas por videollamada.",
  },
  {
    question: "¿Puedo hablar directamente con el abogado que lleva mi caso?",
    answer:
      "Absolutamente. En Reyes & Asociados cada cliente tiene asignado un abogado responsable de su caso, con quien puede comunicarse directamente. Creemos que la comunicación directa es fundamental para una buena relación profesional.",
  },
  {
    question: "¿Qué necesito para iniciar una consulta?",
    answer:
      "Solo necesitas contactarnos a través de nuestro formulario, WhatsApp o teléfono. Es útil que traigas la documentación relacionada con tu caso (contratos, notificaciones, recibos de sueldo, etc.), pero no es indispensable para la primera reunión.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Despido sin causa en Argentina: todo lo que necesitás saber",
    slug: "despido-sin-causa-argentina",
    excerpt:
      "Qué es un despido sin causa, cuánto corresponde de indemnización y cuáles son los pasos a seguir para proteger tus derechos laborales.",
    category: "Derecho Laboral",
    date: "2024-11-15",
    author: "Dra. Valentina Suárez",
    featured: true,
  },
  {
    id: "2",
    title: "¿Qué tipo de sociedad conviene para tu empresa?",
    slug: "tipos-sociedad-argentina",
    excerpt:
      "SRL, SA, SAS o sociedad de hecho: analizamos las ventajas y desventajas de cada estructura jurídica para ayudarte a elegir la más adecuada.",
    category: "Derecho Empresarial",
    date: "2024-10-28",
    author: "Dr. Alejandro Reyes",
    featured: true,
  },
  {
    id: "3",
    title: "Cláusulas esenciales en contratos de locación comercial",
    slug: "clausulas-locacion-comercial",
    excerpt:
      "Los puntos que no pueden faltar en un contrato de alquiler comercial y cómo protegerte de cláusulas abusivas.",
    category: "Contratos",
    date: "2024-10-10",
    author: "Dra. Carolina Méndez",
    featured: false,
  },
  {
    id: "4",
    title: "Accidente de trabajo: derechos y pasos a seguir",
    slug: "accidente-trabajo-derechos",
    excerpt:
      "Qué hacer ante un accidente laboral, cuáles son tus derechos frente a la ART y cuándo conviene iniciar una acción judicial.",
    category: "Derecho Laboral",
    date: "2024-09-20",
    author: "Dra. Valentina Suárez",
    featured: false,
  },
  {
    id: "5",
    title: "Mediación prejudicial: ¿cuándo es obligatoria y cómo funciona?",
    slug: "mediacion-prejudicial-argentina",
    excerpt:
      "Todo sobre la mediación prejudicial obligatoria en Argentina: cuándo aplica, cómo es el proceso y qué esperar de esta instancia.",
    category: "Litigios",
    date: "2024-09-05",
    author: "Dr. Martín Córdoba",
    featured: false,
  },
  {
    id: "6",
    title: "Compliance laboral: por qué tu empresa necesita un programa",
    slug: "compliance-laboral-empresas",
    excerpt:
      "Cómo un programa de cumplimiento normativo puede proteger a tu empresa de sanciones y conflictos laborales costosos.",
    category: "Derecho Empresarial",
    date: "2024-08-18",
    author: "Dra. Valentina Suárez",
    featured: false,
  },
];

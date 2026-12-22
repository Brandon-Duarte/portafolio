export const site = {
  name: "Brandon Duarte",
  fullName: "Brandon Lee Duarte Miranda",
  role: "Desarrollador de Software",
  headline: "IA aplicada y seguridad",
  location: "Santiago, Chile",
  email: "brandon.duarte.dev@gmail.com",
  github: "https://github.com/Brandon-Duarte",
  linkedin: "https://www.linkedin.com/in/brandon-lee-duarte-miranda",
  // Cambia esto por tu URL real de Vercel despues del primer despliegue.
  url: "https://brandon-duarte.vercel.app",
  cv: "/CV-Brandon-Duarte-Miranda.pdf",
  description:
    "Desarrollador de software enfocado en IA aplicada y seguridad: asistentes conversacionales RAG, APIs REST en Java, Go y Python, y pipelines DevSecOps en Jenkins.",
} as const;

export const nav = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#stack", label: "Stack" },
  { href: "#contacto", label: "Contacto" },
] as const;

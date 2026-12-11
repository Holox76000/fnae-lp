import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formation TVA et facturation électronique · FNAE Academy",
  description:
    "16h en visio pour choisir son régime de TVA, facturer juste et se préparer à la facturation électronique de 2026. Formation certifiée Qualiopi, 10 stagiaires max.",
  openGraph: {
    title: "Formation TVA et facturation électronique · FNAE Academy",
    description:
      "16h en visio pour choisir son régime de TVA, facturer juste et se préparer à la réforme de la facturation électronique.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function FormationTvaLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formation communication et prospection commerciale · FNAE Academy",
  description:
    "7h30 en visio pour trouver des clients : positionnement, canaux de communication, les 7 étapes de la vente, SONCASE, QAP. Certifiée Qualiopi, 15 stagiaires max.",
  openGraph: {
    title: "Formation communication et prospection commerciale · FNAE Academy",
    description:
      "7h30 en visio pour mieux communiquer et maîtriser les techniques de vente. 30 min d'accompagnement offertes.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function FormationComLayout({ children }: { children: React.ReactNode }) {
  return children;
}

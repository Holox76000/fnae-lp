import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formation prospection et communication digitale · FNAE Academy",
  description:
    "26h15 en e-learning et classes virtuelles pour construire sa stratégie digitale et repartir avec un plan d'action sur 6 mois. Accès 6 mois, certifiée Qualiopi.",
  openGraph: {
    title: "Formation prospection et communication digitale · FNAE Academy",
    description:
      "26h15 en e-learning et classes virtuelles. Un livrable par module, jusqu'à votre plan d'action commercial sur 6 mois.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function FormationDigitaleLayout({ children }: { children: React.ReactNode }) {
  return children;
}

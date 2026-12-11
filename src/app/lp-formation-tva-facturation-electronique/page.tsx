"use client";

import { FormationLP, type FormationConfig } from "../ui/formation-lp";

/**
 * LP « Gérer efficacement la TVA et la facturation électronique » — 16h en
 * visio (4 modules de 4h), 280 €, 10 stagiaires max. par session.
 * Source : programme FNAE Academy d'août 2026.
 *
 * Les avis affichés sont ceux des apprenants de la FNAE Academy : à remplacer
 * par des avis propres à cette formation dès qu'ils sont collectés.
 */
const CFG: FormationConfig = {
  contentName: "formation_tva",
  ctaLabel: "Préparer ma formation",
  programmeUrl:
    "https://www.formation-autoentrepreneur.fr/wp-content/uploads/2026/10/V2-Programme-TVA-et-facturation-electronique-Aout-2026.docx.pdf",

  hero: {
    badge: "Réforme 2026 · 10 stagiaires max",
    badgeNote: "Organisme de formation certifié Qualiopi",
    title: (
      <>
        TVA et{" "}
        <em className="italic" style={{ color: "var(--accent)" }}>facturation électronique</em>
        {" "}: soyez prêt.
      </>
    ),
    intro: (
      <>
        Choisir son régime de TVA, facturer sans erreur, déclarer dans les délais et aborder la réforme de la facturation électronique sans la subir. 16h en visio avec la{" "}
        <strong className="font-semibold" style={{ color: "#fff" }}>FNAE Academy</strong>, l&apos;organisme de formation de la seule organisation d&apos;auto-entrepreneurs reconnue représentative au niveau national.
      </>
    ),
  },

  offer: {
    eyebrow: "Formation · prochaines sessions",
    price: "280",
    priceNote: (
      <>
        16h de formation en collectif,{" "}
        <strong style={{ color: "var(--ink)" }}>réparties en 4 modules de 4h</strong>.
      </>
    ),
    features: [
      "20 minutes avec un conseiller, sans engagement",
      "10 stagiaires maximum par session",
      "Cas pratiques B to B et B to C, étude de cas finale",
    ],
  },

  fiche: [
    { icon: "clock", value: "16h", label: "4 modules de 4h" },
    { icon: "scale", value: "TVA + e-invoicing", label: "régimes, seuils, déclarations, PDP" },
    { icon: "screen", value: "100 % à distance", label: "10 stagiaires max. par session" },
    { icon: "shield", value: "Certifié Qualiopi", label: "au titre des actions de formation" },
  ],

  pain: {
    eyebrow: "Le point de départ",
    title: "La TVA, vous la subissez ?",
    lead: "Les indépendants qui rejoignent cette formation arrivent presque toujours avec une de ces situations.",
    items: [
      {
        icon: "scale",
        title: "Vous avez franchi le seuil",
        desc: "Vous êtes passé à la TVA sans l'avoir choisi. Franchise en base, réel simplifié, réel normal : vous ne savez pas lequel est le vôtre, ni lequel serait le bon.",
      },
      {
        icon: "card",
        title: "Vos factures vous inquiètent",
        desc: "Mentions obligatoires, taux applicable, reçu ou facture, client professionnel ou particulier : vous facturez en espérant que ça passe.",
      },
      {
        icon: "bell",
        title: "La réforme 2026 vous angoisse",
        desc: "On vous parle de facturation électronique, de e-reporting, de plateformes agréées. Vous ne savez ni ce qui change pour vous, ni à quelle date.",
      },
      {
        icon: "clipboard",
        title: "Vos déclarations sont un calvaire",
        desc: "Périodicité, délais, TVA déductible, régularisations : chaque échéance se joue dans l'urgence et le doute.",
      },
      {
        icon: "compass",
        title: "Vous facturez à l'étranger",
        desc: "Un client dans l'Union européenne, et tout change. La TVA intracommunautaire, personne ne vous l'a jamais expliquée.",
      },
      {
        icon: "clock",
        title: "Vous repoussez le sujet",
        desc: "Vous savez qu'il faudra s'y mettre. Chaque mois de retard rend la mise en conformité plus lourde, et plus chère.",
      },
    ],
    outro: (
      <>
        Vous n&apos;êtes pas seul.{" "}
        <strong>En 2025, la FNAE a fait reculer l&apos;État sur la TVA à 25 000 € : nous connaissons ce sujet mieux que personne.</strong>
      </>
    ),
  },

  steps: {
    eyebrow: "Mode d'emploi",
    title: "Comment ça se passe",
    lead: "Trois étapes, de votre premier échange à la maîtrise complète de vos obligations.",
    items: [
      {
        title: "Vous réservez votre échange",
        desc: "20 minutes avec un conseiller FNAE pour vérifier que cette formation correspond à votre activité et à votre régime de TVA.",
      },
      {
        title: "Vous suivez les 4 modules",
        desc: "16h en visio, en collectif, 10 stagiaires maximum : 4 modules de 4h. Cas pratiques, autodiagnostics et quiz à chaque étape.",
      },
      {
        title: "Vous repartez conforme",
        desc: "Votre régime de TVA justifié, vos factures aux normes, vos déclarations maîtrisées et un outil de facturation électronique conforme identifié.",
      },
    ],
  },

  programme: {
    eyebrow: "Le programme",
    title: "De la compréhension à la mise en pratique",
    lead: "4 modules de 4h, animés par des formateurs experts du régime micro et des évolutions fiscales. Chaque module se clôt sur un objectif opérationnel.",
    gridClass: "sm:grid-cols-2",
    modules: [
      {
        title: "Comprendre le régime de TVA et ses implications.",
        desc: "Franchise en base, réel simplifié, réel normal. Micro-fiscal contre régime réel, effets de seuil et tolérances de dépassement, TVA intracommunautaire. Simulation de l'impact d'un changement de régime. Objectif : savoir déterminer et justifier le régime de TVA adapté à votre activité.",
      },
      {
        title: "Gérer la TVA au quotidien.",
        desc: "Mentions obligatoires et erreurs à éviter, factures B to B et reçus B to C selon les régimes, TVA déductible (que déduire, et à partir de quand), déclaration et paiement, archivage des justificatifs, régularisations. Objectif : maîtriser les règles et les démarches déclaratives.",
      },
      {
        title: "La réforme de la facturation électronique.",
        desc: "Obligations légales et calendrier 2026, distinction entre e-invoicing et e-reporting, rôle des Plateformes Partenaires (PDP), circuit d'une facture dématérialisée, formats et cycle de vie du document, impacts concrets pour les micro-entrepreneurs. Objectif : comprendre les enjeux de la digitalisation fiscale.",
      },
      {
        title: "Mettre en pratique la facturation électronique.",
        desc: "Comment vous recevrez vos factures à partir de septembre 2026, les démarches sans logiciel de facturation, la gestion depuis une application bancaire, l'identification d'un logiciel conforme ou certifié, les bonnes pratiques de suivi des flux. Étude de cas globale TVA + e-facturation.",
      },
    ],
    benefitsTitle: "À la fin de la formation, vous saurez",
    benefits: [
      "Identifier le régime de TVA adapté à votre activité, et le justifier.",
      "Appliquer correctement les règles de facturation et de déclaration.",
      "Utiliser des outils conformes pour la facturation électronique.",
      "Vous adapter aux nouvelles obligations fiscales et numériques à venir.",
      "Organiser l'archivage de vos justificatifs et gérer vos régularisations.",
      "Anticiper la réforme de septembre 2026 au lieu de la découvrir en urgence.",
    ],
  },

  testimonials: [
    {
      name: "Estelle",
      date: "02/12/2024",
      text: "La formation a répondu à mes interrogations et m'a apporté des informations légales supplémentaires. Je vais pouvoir me mettre à jour sur l'exonération de TVA, utiliser le logiciel FNAE Gestion pour ma comptabilité afin d'être dans la légalité, surveiller mon revenu de référence et mes paiements d'impôts, et rédiger mes propres contrats de prestation.",
    },
    {
      name: "Anna",
      date: "10/07/2025",
      text: "J'ai désormais toutes les connaissances requises pour me lancer dans mon activité avec l'assurance de limiter les risques d'erreur de gestion. Tout ce que l'on y voit est très concret, et l'on termine la formation avec une feuille de route.",
    },
    {
      name: "Régine",
      date: "03/06/2025",
      text: "J'ai pu constater que l'auto-entrepreneur a des obligations essentielles dont je n'avais pas connaissance (tenue d'un livret de recettes, compte dédié à l'activité professionnelle, par exemple). Dorénavant, je ne manquerai plus d'informations.",
    },
    {
      name: "Yoann",
      date: "14/03/2025",
      text: "La formation aborde tous les aspects nécessaires au démarrage de son activité et à sa gestion au quotidien, le tout expliqué avec simplicité.",
    },
    {
      name: "Maiwenn",
      date: "19/12/2024",
      text: "J'ai pu obtenir toutes les informations nécessaires pour créer mon entreprise. La formation m'a permis d'éclaircir et de découvrir les tenants et aboutissants de la mise en place de la création de mon entreprise.",
    },
  ],

  pricing: {
    title: "280 € TTC pour 16h de formation",
    lead: "Un tarif unique, annoncé d'avance, sans option ni module à rallonge. La FNAE Academy est un organisme de formation certifié Qualiopi : selon votre situation, la formation peut être prise en charge par votre fonds de formation professionnelle.",
    price: "280",
    priceNote: "Pour les 4 modules, soit 16h de formation en collectif",
    included: [
      "4 modules de 4h, soit 16h en visio avec un formateur",
      "10 stagiaires maximum par session",
      "Cas pratiques de facturation B to B et B to C",
      "Étude de cas globale TVA + facturation électronique",
      "Supports de formation conservables",
    ],
  },

  faqs: [
    {
      q: "À qui s'adresse cette formation ?",
      a: "Aux professions libérales réglementées ou non réglementées assujetties à la TVA, dont l'activité ne bénéficie pas d'une exonération au titre de l'article 261 du CGI. Plus largement, à tout indépendant qui gère la TVA ou s'apprête à y basculer.",
    },
    {
      q: "Quels sont les prérequis ?",
      a: "Aucun prérequis technique n'est exigé, si ce n'est une connaissance de base du fonctionnement de votre propre activité.",
    },
    {
      q: "Comment les 16h sont-elles réparties ?",
      a: "En 4 modules de 4h chacun, en visio avec un formateur, 10 stagiaires maximum par session. Les deux premiers modules portent sur la TVA, les deux suivants sur la facturation électronique et sa mise en pratique.",
    },
    {
      q: "La formation couvre-t-elle bien la réforme de 2026 ?",
      a: "Oui, c'est la moitié du programme. Les modules 3 et 4 traitent du calendrier légal, de la distinction e-invoicing / e-reporting, du rôle des Plateformes Partenaires (PDP), de la façon dont vous recevrez vos factures à partir de septembre 2026 et du choix d'un logiciel conforme.",
    },
    {
      q: "Je n'ai pas de logiciel de facturation, est-ce un problème ?",
      a: "Non. Le module 4 traite précisément des démarches sans logiciel de facturation, et de la gestion de la facturation électronique depuis une application de gestion de compte bancaire.",
    },
    {
      q: "Quel est mon délai d'accès ?",
      a: "Nos sessions sont organisées régulièrement. Le délai entre votre inscription et le début de la formation est généralement de 2 à 4 semaines, selon les sessions disponibles.",
    },
  ],

  final: {
    title: "Prêt pour la facturation électronique ?",
    lead: "Prenez 20 minutes avec un conseiller FNAE pour cadrer votre situation et choisir votre session.",
  },
};

export default function FormationTvaPage() {
  return <FormationLP cfg={CFG} />;
}

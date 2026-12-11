"use client";

import { FormationLP, type FormationConfig } from "../ui/formation-lp";

/**
 * LP « Construire et piloter sa stratégie de prospection et de communication
 * digitale » — 26h15 à distance (23h30 en e-learning + 2h45 en classes
 * virtuelles), 250 €, 20 stagiaires max., accès 6 mois.
 * Source : programme FNAE Academy V5 de novembre 2026.
 *
 * Emplacement prévu pour la mascotte LEXI (réservée à cette formation
 * e-learning d'après le document de référence) : le visuel n'est pas encore
 * dans /public, il sera inséré dans le hero une fois fourni.
 *
 * Les avis affichés sont ceux des apprenants de la FNAE Academy : à remplacer
 * par des avis propres à cette formation dès qu'ils sont collectés.
 */
const CFG: FormationConfig = {
  contentName: "formation_digital",
  ctaLabel: "Préparer ma formation",
  programmeUrl:
    "https://www.formation-autoentrepreneur.fr/wp-content/uploads/2026/11/Programme_-_Construire_et_piloter_sa_strategie_de_prospection_et_de_communication_digitale_-_V5_novembre_2026.docx.pdf",

  hero: {
    badge: "E-learning · accès 6 mois",
    badgeNote: "Organisme de formation certifié Qualiopi",
    title: (
      <>
        Votre stratégie digitale, et un{" "}
        <em className="italic" style={{ color: "var(--accent)" }}>plan sur 6 mois</em>
        {" "}à la fin.
      </>
    ),
    intro: (
      <>
        26h15 à distance, à votre rythme, avec 4 classes virtuelles animées en direct. Chaque module produit un livrable personnalisé que vous réutilisez au suivant, jusqu&apos;à votre plan d&apos;action commercial et de communication. Par la{" "}
        <strong className="font-semibold" style={{ color: "#fff" }}>FNAE Academy</strong>, organisme de formation de la fédération des auto-entrepreneurs.
      </>
    ),
  },

  offer: {
    eyebrow: "Formation · inscriptions ouvertes",
    price: "250",
    priceNote: (
      <>
        26h15 de formation à distance,{" "}
        <strong style={{ color: "var(--ink)" }}>6 mois d&apos;accès à la plateforme</strong>.
      </>
    ),
    features: [
      "20 minutes avec un conseiller, sans engagement",
      "23h30 en e-learning + 2h45 en classes virtuelles",
      "Un livrable téléchargeable à chaque séquence",
    ],
  },

  fiche: [
    { icon: "clock", value: "26h15", label: "23h30 e-learning + 2h45 en direct" },
    { icon: "book", value: "Accès 6 mois", label: "reprise exacte là où vous arrêtez" },
    { icon: "users", value: "4 classes virtuelles", label: "20 stagiaires max. par session" },
    { icon: "shield", value: "Certifié Qualiopi", label: "au titre des actions de formation" },
  ],

  pain: {
    eyebrow: "Le point de départ",
    title: "Vous vous reconnaissez ?",
    lead: "Les indépendants qui rejoignent ce parcours arrivent presque toujours avec une de ces situations.",
    items: [
      {
        icon: "compass",
        title: "Vous n'avez pas de cap",
        desc: "Vous communiquez par à-coups, au gré de l'inspiration et des creux d'activité. Aucune stratégie derrière, donc aucun résultat cumulatif.",
      },
      {
        icon: "clock",
        title: "Vous n'avez pas de créneau fixe",
        desc: "Une formation en journée, c'est une journée facturable perdue. Vous avez besoin d'avancer le soir, le week-end, par morceaux.",
      },
      {
        icon: "spark",
        title: "Vous êtes noyé par les outils",
        desc: "LinkedIn, Instagram, newsletter, SEO, IA générative : tout le monde vous dit quoi faire, personne ne vous dit par où commencer ni ce qui vaut pour vous.",
      },
      {
        icon: "target",
        title: "Votre proposition de valeur est floue",
        desc: "Vous savez ce que vous faites, mais pas le formuler de manière à ce que le bon client s'y reconnaisse immédiatement.",
      },
      {
        icon: "scale",
        title: "Vous ne mesurez rien",
        desc: "Vous ignorez ce qui vous amène des clients. Donc vous continuez tout, un peu, sans jamais arbitrer.",
      },
      {
        icon: "clipboard",
        title: "Vos formations finissent en notes",
        desc: "Vous avez déjà suivi des webinaires. Résultat : des notes jamais relues. Ici, chaque séquence produit une fiche personnalisée que vous réutilisez.",
      },
    ],
    outro: (
      <>
        Vous n&apos;êtes pas seul.{" "}
        <strong>Ce parcours est conçu pour les indépendants qui n&apos;ont ni le temps ni l&apos;envie de théorie : chaque module produit un livrable.</strong>
      </>
    ),
  },

  steps: {
    eyebrow: "Mode d'emploi",
    title: "Comment ça se passe",
    lead: "Un parcours cadré du questionnaire de positionnement à votre plan d'action sur six mois.",
    items: [
      {
        title: "Vous êtes positionné en amont",
        desc: "Un questionnaire recueille votre activité, votre cible, vos pratiques actuelles, vos attentes et vos contraintes d'organisation. La formatrice s'en sert pour adapter les exemples et vos retours personnalisés.",
      },
      {
        title: "Vous avancez à votre rythme",
        desc: "23h30 en e-learning, en séquences de 35 min à 1h55, interrompables et reprises au point exact où vous les avez quittées. 4 classes virtuelles en direct jalonnent le parcours, dont celle de lancement.",
      },
      {
        title: "Vous repartez avec votre plan",
        desc: "Chaque séquence produit une fiche personnalisée téléchargeable, réutilisée à la suivante, jusqu'à la formalisation de votre plan d'action commercial et de communication sur 6 mois.",
      },
    ],
  },

  programme: {
    eyebrow: "Le programme",
    title: "Un parcours à progression continue",
    lead: "Cinq compétences construites dans l'ordre, chacune s'appuyant sur le livrable de la précédente. 23h30 en autonomie, 2h45 en classe virtuelle avec la formatrice.",
    gridClass: "sm:grid-cols-2 lg:grid-cols-3",
    modules: [
      {
        title: "Définir votre positionnement et votre proposition de valeur.",
        desc: "Ateliers guidés et autodiagnostics pour formuler ce que vous apportez, à qui, et en quoi vous vous distinguez. C'est le socle réutilisé par tout le reste du parcours.",
      },
      {
        title: "Élaborer une stratégie de communication adaptée à vos cibles.",
        desc: "Exercices de tri et de reformulation pour relier chaque cible à un message et à un rythme de publication tenables dans votre quotidien.",
      },
      {
        title: "Utiliser efficacement les canaux digitaux.",
        desc: "Arbitrer entre les canaux plutôt que les cumuler, avec des ateliers courts d'usage raisonné de l'IA générative appliqués à la production de contenus — et vérification systématique des résultats obtenus.",
      },
      {
        title: "Mettre en œuvre les techniques de vente.",
        desc: "SONCASE pour structurer vos arguments, QAP pour questionner, les 3V pour soigner la façon dont vous le dites. Mises en situation à choix.",
      },
      {
        title: "Évaluer et piloter votre performance commerciale.",
        desc: "Calculateurs et tableaux de bord pour mesurer ce qui produit des clients, arbitrer vos efforts, et formaliser votre plan d'action sur six mois.",
      },
    ],
    benefitsTitle: "À la fin de la formation, vous saurez",
    benefits: [
      "Définir votre positionnement et votre proposition de valeur.",
      "Élaborer une stratégie de communication adaptée à vos cibles.",
      "Utiliser efficacement les canaux digitaux, IA générative comprise.",
      "Mettre en œuvre les techniques de vente SONCASE, QAP et 3V.",
      "Évaluer et piloter votre performance commerciale.",
      "Dérouler un plan d'action commercial et de communication sur 6 mois.",
    ],
  },

  testimonials: [
    {
      name: "Anna",
      date: "10/07/2025",
      text: "J'ai désormais toutes les connaissances requises pour me lancer dans mon activité avec l'assurance de limiter les risques d'erreur de gestion. Tout ce que l'on y voit est très concret, et l'on termine la formation avec une feuille de route.",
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
    {
      name: "Estelle",
      date: "02/12/2024",
      text: "La formation a répondu à mes interrogations et m'a apporté des informations légales supplémentaires. Je vais pouvoir me mettre à jour sur l'exonération de TVA, utiliser le logiciel FNAE Gestion pour ma comptabilité afin d'être dans la légalité, surveiller mon revenu de référence et mes paiements d'impôts, et rédiger mes propres contrats de prestation.",
    },
    {
      name: "Régine",
      date: "03/06/2025",
      text: "J'ai pu constater que l'auto-entrepreneur a des obligations essentielles dont je n'avais pas connaissance (tenue d'un livret de recettes, compte dédié à l'activité professionnelle, par exemple). Dorénavant, je ne manquerai plus d'informations.",
    },
  ],

  pricing: {
    title: "250 € TTC pour 26h15 de parcours",
    lead: "Un tarif unique, annoncé d'avance, sans option ni module à rallonge. La FNAE Academy est un organisme de formation certifié Qualiopi : selon votre situation, la formation peut être prise en charge par votre fonds de formation professionnelle.",
    price: "250",
    priceNote: "Pour le parcours complet, 6 mois d'accès à la plateforme",
    included: [
      "23h30 de e-learning interactif, en séquences de 35 min à 1h55",
      "4 classes virtuelles animées en direct par la formatrice",
      "Une fiche personnalisée téléchargeable à chaque séquence",
      "Un forum de discussion dédié à chaque séquence",
      "Assistance pédagogique sous 2 jours ouvrés, technique sous 1 jour ouvré",
      "Votre plan d'action commercial et de communication sur 6 mois",
    ],
  },

  faqs: [
    {
      q: "À qui s'adresse cette formation ?",
      a: "À tous les travailleurs indépendants, y compris les professions libérales non réglementées et les professions libérales réglementées affiliées à la CIPAV.",
    },
    {
      q: "Comment se répartissent les 26h15 ?",
      a: "23h30 de travail en autonomie sur la plateforme e-learning, en séquences de 35 minutes à 1h55, et 2h45 en classes virtuelles animées en direct par la formatrice. 20 stagiaires maximum par session.",
    },
    {
      q: "Combien de temps ai-je accès à la plateforme ?",
      a: "6 mois à compter de la date de réalisation de la classe virtuelle de lancement. La plateforme est accessible en continu et reprend votre parcours au point exact où vous l'avez interrompu.",
    },
    {
      q: "Je suis seul face à mon écran ?",
      a: "Non. Quatre classes virtuelles en direct permettent les échanges, les questions et le feedback. Chaque séquence a son forum de discussion. L'assistance pédagogique répond sous 2 jours ouvrés et l'assistance technique sous 1 jour ouvré.",
    },
    {
      q: "Qu'est-ce que je produis concrètement ?",
      a: "Chaque séquence donne lieu à une fiche personnalisée, générée à partir de vos réponses et téléchargeable. Vous la réutilisez dans la séquence suivante, jusqu'à la formalisation de votre plan d'action commercial et de communication sur six mois.",
    },
    {
      q: "Comment la formation est-elle validée ?",
      a: "La plateforme enregistre la complétion de chaque module, le temps de connexion, la progression et les résultats des évaluations. La complétion est déclenchée par l'arrivée sur le dernier écran du module, jamais par un seuil de score. Les classes virtuelles font l'objet d'une convocation, d'une feuille d'émargement et d'un relevé de connexion.",
    },
    {
      q: "Et si j'ai une contrainte technique ou une situation de handicap ?",
      a: "Le questionnaire de positionnement envoyé avant l'entrée en formation permet d'identifier en amont les besoins d'adaptation liés à une situation de handicap ou à une contrainte technique. Nos formations sont adaptées aux handicaps.",
    },
  ],

  final: {
    title: "Prêt à piloter votre communication ?",
    lead: "Prenez 20 minutes avec un conseiller FNAE pour cadrer votre projet et démarrer le parcours.",
  },
};

export default function FormationProspectionDigitalePage() {
  return <FormationLP cfg={CFG} />;
}

"use client";

import { FormationLP, type FormationConfig } from "../ui/formation-lp";

/**
 * LP « Le mode d'emploi de la micro-entreprise » — 7h30 en visio, 250 €.
 * Référence : programme FNAE Academy d'août 2026 (15 stagiaires max. par
 * session, 30 min d'accompagnement offertes à l'issue de la formation).
 */
const CFG: FormationConfig = {
  contentName: "formation_ae",
  ctaLabel: "Préparer ma formation",
  programmeUrl:
    "https://www.formation-autoentrepreneur.fr/wp-content/uploads/2026/10/V2-Programme-Le-mode-demploi-de-la-micro-entreprise-Aout-2026.docx.pdf",

  hero: {
    badge: "9,8/10 · 100 % recommandent",
    badgeNote: "Organisme de formation certifié Qualiopi",
    title: (
      <>
        Maîtrisez votre{" "}
        <em className="italic" style={{ color: "var(--accent)" }}>micro-entreprise</em>
        {" "}en 7h30.
      </>
    ),
    intro: (
      <>
        URSSAF, TVA, facturation, cotisations, passage en société : la formation collective 100 % à distance de la{" "}
        <strong className="font-semibold" style={{ color: "#fff" }}>FNAE Academy</strong>, l&apos;organisme de formation de la seule organisation d&apos;auto-entrepreneurs reconnue représentative au niveau national.
      </>
    ),
  },

  offer: {
    eyebrow: "Formation · prochaines sessions",
    price: "250",
    priceNote: (
      <>
        7h30 de formation en collectif,{" "}
        <strong style={{ color: "var(--ink)" }}>30 min d&apos;accompagnement offertes</strong>.
      </>
    ),
    features: [
      "20 minutes avec un conseiller, sans engagement",
      "6 modules animés par des experts du régime micro",
      "15 stagiaires maximum par session",
    ],
  },

  fiche: [
    { icon: "clock", value: "7h30", label: "de formation en collectif" },
    { icon: "book", value: "6 modules", label: "du régime au passage de cap" },
    { icon: "screen", value: "100 % à distance", label: "15 stagiaires max. par session" },
    { icon: "shield", value: "Certifié Qualiopi", label: "au titre des actions de formation" },
  ],

  pain: {
    eyebrow: "Le point de départ",
    title: "Vous vous reconnaissez ?",
    lead: "Les auto-entrepreneurs qui rejoignent notre formation arrivent presque toujours avec une de ces cinq situations.",
    items: [
      {
        icon: "bell",
        title: "Vous repoussez",
        desc: "Vous repoussez l'ouverture de vos courriers URSSAF. À chaque fois, vous craignez la mauvaise nouvelle.",
      },
      {
        icon: "scale",
        title: "Vous pataugez",
        desc: "Vous pataugez avec la TVA. Vous ne savez pas si vous êtes dans les clous, et personne ne vous l'a vraiment expliqué.",
      },
      {
        icon: "card",
        title: "Vous improvisez",
        desc: "Vous facturez vos clients sans être sûr de bien faire. Mention obligatoire, taux applicable, conformité : vous improvisez.",
      },
      {
        icon: "compass",
        title: "Vous êtes perdu(e)",
        desc: "Vous voulez créer votre micro mais vous avez douze onglets ouverts. INPI, URSSAF, code APE, plafonds, TVA : par où commencer ?",
      },
      {
        icon: "clock",
        title: "Vous procrastinez",
        desc: "Vous avez honte de ne pas tout maîtriser. Du coup, vous n'avez jamais osé demander de l'aide. Et la situation s'aggrave.",
      },
    ],
    outro: (
      <>
        Vous n&apos;êtes pas seul.{" "}
        <strong>C&apos;est exactement pour cela que la FNAE forme les auto-entrepreneurs depuis 2009.</strong>
      </>
    ),
  },

  steps: {
    eyebrow: "Mode d'emploi",
    title: "Comment ça se passe",
    lead: "Trois étapes, de votre premier échange au rendez-vous de suivi post-formation.",
    items: [
      {
        title: "Vous réservez votre échange",
        desc: "20 minutes avec un conseiller FNAE pour cadrer votre situation, vos objectifs et la session qui vous convient.",
      },
      {
        title: "Vous suivez les 6 modules",
        desc: "7h30 en visio, en collectif, 15 stagiaires maximum : une journée ou deux demi-journées. Ateliers, quiz et travail individuel entre les modules.",
      },
      {
        title: "Vous repartez outillé",
        desc: "Livret de formation personnalisé, feuille de route pour votre activité, et 30 min d'accompagnement offertes à l'issue de la formation.",
      },
    ],
  },

  programme: {
    eyebrow: "Le programme",
    title: "Devenir un auto-entrepreneur serein",
    lead: "6 modules, 7h30 au total, animés par des experts du régime micro. Du premier jour de votre activité jusqu'au passage de cap.",
    modules: [
      {
        title: "Le régime micro-entreprise : tout comprendre.",
        desc: "Seuils, obligations, droits, fiscalité, protection sociale. La vision d'ensemble.",
      },
      {
        title: "Démarches de création.",
        desc: "INPI, URSSAF, code APE, choix du régime fiscal, ACRE, ouverture du compte dédié. Pas à pas.",
      },
      {
        title: "Facturation et obligations comptables.",
        desc: "Mentions obligatoires, livre de recettes, conservation des justificatifs, TVA.",
      },
      {
        title: "Protection sociale et fiscalité personnelle.",
        desc: "Cotisations, retraite, indemnités journalières, impôt sur le revenu.",
      },
      {
        title: "Développement et passage de cap.",
        desc: "Anticiper les seuils, décider du basculement vers EI/EURL/SASU, sécuriser la croissance.",
      },
      {
        title: "Outils, méthodes et bon suivi administratif.",
        desc: "Routines, outils, plateforme FNAE Gestion, accès au groupe adhérents.",
      },
    ],
    benefitsTitle: "À la fin de la formation, vous saurez",
    benefits: [
      "Comprendre vos obligations URSSAF, fiscales et sociales, et savoir y répondre sans paniquer.",
      "Anticiper le seuil de TVA et savoir exactement quoi faire si vous le dépassez.",
      "Émettre des factures conformes, suivre votre comptabilité, déclarer votre CA sans erreur.",
      "Décider en connaissance de cause si et quand passer en société. Sans subir le basculement.",
      "Repartir avec votre livret de formation personnalisé et une feuille de route concrète.",
    ],
  },

  testimonials: [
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
  ],

  pricing: {
    title: "250 € TTC, accompagnement compris",
    lead: "Un tarif unique, annoncé d'avance, sans option ni module à rallonge. La FNAE Academy est un organisme de formation certifié Qualiopi : selon votre situation, la formation peut être prise en charge par votre fonds de formation professionnelle.",
    price: "250",
    priceNote: "Pour la formation complète, accompagnement post-formation inclus",
    included: [
      "6 modules, 7h30 de formation en collectif et à distance",
      "15 stagiaires maximum par session",
      "Un livret de formation personnalisé à votre activité",
      "30 min d'accompagnement offertes à l'issue de la formation",
      "L'accès au groupe privé des adhérents et aux webinaires",
    ],
  },

  faqs: [
    {
      q: "Quelle différence avec une formation gratuite URSSAF ou CCI ?",
      a: "L'URSSAF, la CCI ou France Num proposent de l'information générale. La FNAE Academy propose un accompagnement structuré, avec ateliers, suivi individuel et livret personnalisé. Vous ne sortez pas avec des notes mais avec une feuille de route opérationnelle pour votre situation.",
    },
    {
      q: "Combien de temps me prendra la formation ?",
      a: "La formation dure 7h30 au total, en collectif. Vous pouvez la suivre en une journée ou en deux demi-journées. 100 % à distance, en visio avec un formateur, 15 stagiaires maximum par session.",
    },
    {
      q: "Quels sont les prérequis ?",
      a: "Avoir un projet de création de micro-entreprise, ou être déjà installé en tant que micro-entrepreneur. Aucun prérequis technique n'est demandé.",
    },
    {
      q: "Quel est mon délai d'accès ?",
      a: "Nos sessions sont organisées régulièrement. Le délai entre votre inscription et le début de la formation est généralement de 2 à 4 semaines, selon le format choisi et les sessions disponibles.",
    },
    {
      q: "Que se passe-t-il après la formation ?",
      a: "Vous repartez avec votre livret de formation personnalisé, et 30 minutes d'accompagnement individuel vous sont offertes à l'issue de la formation. Vous accédez également au groupe privé Facebook des adhérents FNAE et à nos webinaires thématiques.",
    },
    {
      q: "Et si je ne suis pas satisfait ?",
      a: "Nos taux de satisfaction sont publics : 9,8/10 et 100 % de recommandation. Si malgré tout vous estimez que la formation ne correspond pas, contactez-nous. Nous trouverons une solution adaptée à votre situation.",
    },
  ],

  final: {
    title: "Prêt à maîtriser la micro-entreprise ?",
    lead: "Découvrir notre formation et développer les compétences essentielles pour entreprendre en toute confiance.",
  },
};

export default function FormationAutoEntrepreneurPage() {
  return <FormationLP cfg={CFG} />;
}

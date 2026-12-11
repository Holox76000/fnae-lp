"use client";

import { FormationLP, type FormationConfig } from "../ui/formation-lp";

/**
 * LP « Optimiser la communication et la prospection commerciale » — 7h30 en
 * visio, 250 €, 15 stagiaires max., 30 min d'accompagnement offertes.
 * Source : programme FNAE Academy d'août 2026.
 *
 * Le programme officiel est structuré en 2 modules (Communiquer, Vendre) :
 * les six cartes ci-dessous reprennent leurs séquences, pour que le visiteur
 * voie le contenu réel plutôt que deux intitulés génériques.
 *
 * Les avis affichés sont ceux des apprenants de la FNAE Academy : à remplacer
 * par des avis propres à cette formation dès qu'ils sont collectés.
 */
const CFG: FormationConfig = {
  contentName: "formation_com",
  ctaLabel: "Préparer ma formation",
  programmeUrl:
    "https://www.formation-autoentrepreneur.fr/wp-content/uploads/2026/10/V2-Programme-Prospection-et-communication-commerciale-Aout-2026.docx.pdf",

  hero: {
    badge: "9,8/10 · 100 % recommandent",
    badgeNote: "Organisme de formation certifié Qualiopi",
    title: (
      <>
        Trouvez des clients, arrêtez d&apos;
        <em className="italic" style={{ color: "var(--accent)" }}>attendre</em>
        {" "}qu&apos;ils viennent.
      </>
    ),
    intro: (
      <>
        Positionnement, canaux de communication, réseaux sociaux, les 7 étapes de la vente, SONCASE, QAP : 7h30 en visio avec la{" "}
        <strong className="font-semibold" style={{ color: "#fff" }}>FNAE Academy</strong> pour construire une communication qui vous ressemble et une prospection qui aboutit.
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
      "15 stagiaires maximum par session",
      "Méthodes de vente éprouvées : SONCASE, QAP, 3V",
    ],
  },

  fiche: [
    { icon: "clock", value: "7h30", label: "de formation en collectif" },
    { icon: "target", value: "2 volets", label: "communiquer, puis vendre" },
    { icon: "screen", value: "100 % à distance", label: "15 stagiaires max. par session" },
    { icon: "shield", value: "Certifié Qualiopi", label: "au titre des actions de formation" },
  ],

  pain: {
    eyebrow: "Le point de départ",
    title: "Vous vous reconnaissez ?",
    lead: "Les indépendants qui rejoignent cette formation arrivent presque toujours avec une de ces situations.",
    items: [
      {
        icon: "compass",
        title: "Vous parlez à tout le monde",
        desc: "Donc à personne. Vous n'avez jamais vraiment défini votre clientèle cible, et votre communication s'adresse à une moyenne qui n'existe pas.",
      },
      {
        icon: "chat",
        title: "Vous ne savez pas vous présenter",
        desc: "On vous demande ce que vous faites et vous improvisez une réponse différente chaque fois. Votre activité mérite une phrase qui marque.",
      },
      {
        icon: "spark",
        title: "Vous publiez sans résultat",
        desc: "Vous postez sur les réseaux sociaux quand vous y pensez, sans plan ni mesure. Impossible de savoir ce qui fonctionne.",
      },
      {
        icon: "phone",
        title: "La vente vous met mal à l'aise",
        desc: "Vous êtes excellent dans votre métier, mais parler argent et conclure vous bloque. Résultat : vous bradez, ou vous laissez filer.",
      },
      {
        icon: "scale",
        title: "Vous ignorez où vous situer",
        desc: "Vos concurrents, leurs prix, leurs arguments : vous n'avez jamais pris le temps d'analyser votre positionnement face à eux.",
      },
      {
        icon: "clipboard",
        title: "Vos devis restent sans réponse",
        desc: "Vous envoyez, puis vous attendez. Sans relance structurée ni argumentaire préparé, la moitié des opportunités s'évapore.",
      },
    ],
    outro: (
      <>
        Vous n&apos;êtes pas seul.{" "}
        <strong>La FNAE forme les auto-entrepreneurs au développement commercial depuis 2009.</strong>
      </>
    ),
  },

  steps: {
    eyebrow: "Mode d'emploi",
    title: "Comment ça se passe",
    lead: "Trois étapes, de votre premier échange au rendez-vous d'accompagnement post-formation.",
    items: [
      {
        title: "Vous réservez votre échange",
        desc: "20 minutes avec un conseiller FNAE pour cadrer votre activité, votre clientèle cible et la session qui vous convient.",
      },
      {
        title: "Vous suivez la formation",
        desc: "7h30 en visio, en collectif, 15 stagiaires maximum. Exposés, discussions dirigées, travaux de groupe, autodiagnostics et quiz.",
      },
      {
        title: "Vous passez à l'action",
        desc: "Vous repartez avec votre positionnement, vos canaux de communication choisis et chiffrés, vos objectifs de vente SMART et 30 min d'accompagnement offertes.",
      },
    ],
  },

  programme: {
    eyebrow: "Le programme",
    title: "Communiquer, puis vendre",
    lead: "Deux modules, 7h30 au total. Le premier construit votre communication, le second vous outille pour transformer les contacts en clients.",
    unit: "SÉQUENCE",
    modules: [
      {
        title: "Expliciter votre activité.",
        desc: "Comprendre la raison d'être de votre activité, savoir la présenter, créer votre identité visuelle.",
      },
      {
        title: "Analyser votre stratégie de communication.",
        desc: "Connaître les différents types de communication, mesurer les avantages d'une stratégie structurée et savoir l'expliquer.",
      },
      {
        title: "Construire votre plan de communication.",
        desc: "Analyser vos forces et faiblesses et celles de votre environnement, lever vos contraintes, définir objectifs et cibles, distinguer les moyens, utiliser les réseaux sociaux, programmer vos actions et évaluer leur efficacité.",
      },
      {
        title: "Maîtriser les 7 étapes de la vente.",
        desc: "Nommer les 7 étapes, construire vos objectifs de vente SMART, préparer votre visite et vos outils de vente.",
      },
      {
        title: "Connaître et découvrir votre client.",
        desc: "Mettre en œuvre la méthode SONCASE pour répertorier les avantages de vos produits ou services, découvrir les besoins de votre client, le contacter avec les bons outils, appliquer les 3V de la communication et la méthode QAP.",
      },
      {
        title: "Convaincre et conclure.",
        desc: "Comprendre les attentes de votre client, différencier besoin et motivation, questionner efficacement, présenter et argumenter votre offre, conclure votre vente et en garantir la bonne exécution.",
      },
    ],
    benefitsTitle: "À la fin de la formation, vous saurez",
    benefits: [
      "Identifier votre clientèle cible et les points forts de votre offre.",
      "Sélectionner les canaux de communication adaptés et évaluer leurs coûts.",
      "Analyser votre positionnement face à la concurrence.",
      "Mesurer l'efficacité de vos actions de communication.",
      "Construire des objectifs de vente SMART et préparer vos rendez-vous.",
      "Contacter, comprendre et convaincre vos clients avec des méthodes éprouvées.",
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
    title: "250 € TTC, accompagnement compris",
    lead: "Un tarif unique, annoncé d'avance, sans option ni module à rallonge. La FNAE Academy est un organisme de formation certifié Qualiopi : selon votre situation, la formation peut être prise en charge par votre fonds de formation professionnelle.",
    price: "250",
    priceNote: "Pour la formation complète, accompagnement post-formation inclus",
    included: [
      "7h30 de formation en visio avec un formateur",
      "15 stagiaires maximum par session",
      "Les méthodes SONCASE, QAP et 3V appliquées à votre offre",
      "30 min d'accompagnement offertes à l'issue de la formation",
      "Supports de formation conservables",
    ],
  },

  faqs: [
    {
      q: "À qui s'adresse cette formation ?",
      a: "Aux auto-entrepreneurs et professionnels qui souhaitent améliorer leur prospection et leur communication, qu'ils démarrent ou qu'ils cherchent à relancer leur activité.",
    },
    {
      q: "Faut-il déjà savoir vendre ?",
      a: "Non. La formation part de vos connaissances existantes et construit les méthodes pas à pas, y compris pour ceux que la vente met mal à l'aise.",
    },
    {
      q: "Combien de temps me prendra la formation ?",
      a: "7h30 au total, en visio avec un formateur, 15 stagiaires maximum par session. 100 % à distance, via Clickmeeting : un test technique peut être organisé en amont pour se familiariser avec l'outil.",
    },
    {
      q: "En quoi est-ce différent d'un contenu gratuit sur les réseaux ?",
      a: "Vous travaillez sur votre propre activité, avec un formateur qui vous répond en direct, et des méthodes structurées (SONCASE, QAP, 3V, objectifs SMART) plutôt que des conseils génériques. Vous terminez avec un plan applicable, pas une liste de bonnes intentions.",
    },
    {
      q: "Que se passe-t-il après la formation ?",
      a: "30 minutes d'accompagnement individuel vous sont offertes à l'issue de la formation. Vous accédez également au groupe privé des adhérents FNAE et à nos webinaires thématiques.",
    },
    {
      q: "Quel est mon délai d'accès ?",
      a: "Nos sessions sont organisées régulièrement. Le délai entre votre inscription et le début de la formation est généralement de 2 à 4 semaines, selon les sessions disponibles.",
    },
  ],

  final: {
    title: "Prêt à aller chercher vos clients ?",
    lead: "Prenez 20 minutes avec un conseiller FNAE pour cadrer votre situation et choisir votre session.",
  },
};

export default function FormationCommunicationPage() {
  return <FormationLP cfg={CFG} />;
}

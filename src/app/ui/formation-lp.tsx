"use client";

import type { ReactNode } from "react";
import { CTA, Eyebrow, FAQItem, Icon } from "./editorial";
import { QUALIOPI_CERT_URL, useCalendly } from "./calendly";
import { usePixel } from "./tracking";

/**
 * Gabarit des landing pages « formation » de la FNAE Academy.
 *
 * Les quatre formations du catalogue partagent exactement la même page : seuls
 * changent le récit, la fiche technique, le programme et le tarif. Le gabarit
 * vit donc ici une seule fois, et chaque LP se réduit à sa configuration.
 * Les sections de preuve (chiffres, instances, approche, légitimité, footer)
 * sont identiques d'une LP à l'autre : elles ont leurs valeurs par défaut
 * ci-dessous, surchargeables au cas par cas.
 */

export const PHONE = "06 28 05 93 51";
const PHONE_HREF = "tel:+33628059351";

export type ListItem = { icon: string; title: string; desc: string };
export type Module = { title: string; desc: string };
export type Testimonial = { name: string; date: string; text: string };
export type Faq = { q: string; a: string };

export type FormationConfig = {
  /** Identifie la LP dans Meta et GTM (`content_name`). */
  contentName: string;
  /** Libellé repris sur tous les boutons de la page. */
  ctaLabel: string;

  hero: {
    badge: string;
    badgeNote: string;
    title: ReactNode;
    intro: ReactNode;
  };

  offer: {
    eyebrow: string;
    price: string;
    priceNote: ReactNode;
    features: string[];
  };

  /** Bandeau sous le hero : 4 repères de la fiche formation. */
  fiche: { icon: string; value: string; label: string }[];

  pain: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ListItem[];
    outro: ReactNode;
  };

  steps: { eyebrow: string; title: string; lead: string; items: Module[] };

  programme: {
    eyebrow: string;
    title: string;
    lead: string;
    modules: Module[];
    /** Par défaut 3 colonnes ; à réduire quand la formation a peu de modules. */
    gridClass?: string;
    /** Mot employé pour numéroter les cartes : « MODULE », « SÉQUENCE »… */
    unit?: string;
    benefitsTitle: string;
    benefits: string[];
  };

  testimonials: Testimonial[];

  pricing: { title: string; lead: ReactNode; price: string; priceNote: string; included: string[] };

  faqs: Faq[];

  final: { title: string; lead: string };

  /** Lien vers le programme officiel (PDF), affiché près du tarif. */
  programmeUrl?: string;

  stats?: { v: string; l: string }[];
  whyAcademy?: Module[];
  legitimacy?: ListItem[];
};

// ─── Blocs communs aux quatre LP ──────────────────────────────────────────
const DEFAULT_STATS = [
  { v: "85 000+", l: "auto-entrepreneurs accompagnés depuis 2009" },
  { v: "9,8/10", l: "note moyenne de nos apprenants" },
  { v: "100 %", l: "recommandent la formation" },
];

const INSTANCES = [
  { src: "/logos/dgfip.svg", alt: "Direction Générale des Finances Publiques" },
  { src: "/logos/urssaf.svg", alt: "Urssaf" },
  { src: "/logos/inpi.svg", alt: "INPI" },
  { src: "/logos/cpsti.png", alt: "CPSTI" },
  { src: "/logos/cipav.svg", alt: "La CIPAV" },
  { src: "/logos/caisse-depots.svg", alt: "Caisse des Dépôts" },
];

const DEFAULT_WHY_ACADEMY: Module[] = [
  {
    title: "Des formations conçues pour les micro-entrepreneurs",
    desc: "La FNAE Academy propose des formations spécifiquement adaptées aux réalités de la micro-entreprise. Vous développez les compétences et les connaissances nécessaires pour créer, gérer et développer votre activité en toute confiance.",
  },
  {
    title: "Une expertise dédiée à la micro-entreprise",
    desc: "Fiscalité, TVA, gestion, facturation électronique ou développement commercial : nos formations abordent les sujets essentiels à votre activité, avec des contenus concrets et adaptés à votre quotidien d'entrepreneur.",
  },
  {
    title: "Des formateurs experts et engagés",
    desc: "Bénéficiez de l'accompagnement de formateurs spécialisés, qui maîtrisent les enjeux du régime de la micro-entreprise et vous aident à mieux comprendre vos obligations et à adopter les bonnes pratiques.",
  },
];

const DEFAULT_LEGITIMACY: ListItem[] = [
  {
    icon: "shield",
    title: "Une fédération qui défend",
    desc: "En 2025, nous avons fait reculer l'État sur la TVA à 25 000 €. La loi du 3 novembre 2025 a confirmé notre victoire. Vous vous formez avec celle qui se bat pour vous.",
  },
  {
    icon: "columns",
    title: "Légitimité institutionnelle",
    desc: "Seule organisation d'auto-entrepreneurs reconnue représentative au niveau national. Nous siégeons au CPSTI, à l'URSSAF, aux CAF.",
  },
  {
    icon: "award",
    title: "Pas un gourou, une fédération",
    desc: "Pas de promesse de richesse facile, pas de programme à 5 000 €. Une formation institutionnelle, dispensée par un organisme certifié Qualiopi.",
  },
];

// ─── Gabarit ──────────────────────────────────────────────────────────────
export function FormationLP({ cfg }: { cfg: FormationConfig }) {
  usePixel(cfg.contentName);
  const { openCalendly, trackPhoneClick } = useCalendly(cfg.contentName);

  const stats = cfg.stats ?? DEFAULT_STATS;
  const whyAcademy = cfg.whyAcademy ?? DEFAULT_WHY_ACADEMY;
  const legitimacy = cfg.legitimacy ?? DEFAULT_LEGITIMACY;
  const unit = cfg.programme.unit ?? "MODULE";

  return (
    <div className="lp-ed min-h-screen">

      {/* ---------------------------------------------------------------- Header */}
      <header
        className="sticky top-0 z-50 border-b rule"
        style={{ backgroundColor: "rgba(251,248,244,0.88)", backdropFilter: "blur(12px)" }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <img src="/logos/fnae-logo.png" alt="FNAE" width={826} height={254} fetchPriority="high" className="h-11 w-auto" />
          <button
            type="button"
            onClick={openCalendly}
            style={{ backgroundColor: "var(--ink)" }}
            className="text-white px-5 py-2.5 rounded-[3px] text-[13px] font-semibold hover:opacity-90 transition"
          >
            {cfg.ctaLabel}
          </button>
        </div>
      </header>

      {/* ---------------------------------------------------------------- Hero */}
      <section
        className="grain relative overflow-hidden"
        style={{
          backgroundColor: "var(--ink)",
          backgroundImage:
            "radial-gradient(80rem 40rem at 78% -10%, rgba(26,114,180,0.55), transparent 60%), radial-gradient(45rem 30rem at 8% 110%, rgba(237,105,82,0.20), transparent 65%)",
        }}
      >
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-0 lg:pt-24">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-16 items-start pb-16">
            {/* Colonne récit */}
            <div className="text-white">
              <div data-rise style={{ animationDelay: "0ms" }} className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-8">
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-[3px]"
                  style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
                >
                  {cfg.hero.badge}
                </span>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {cfg.hero.badgeNote}
                </span>
              </div>

              <h1 data-rise style={{ animationDelay: "70ms" }} className="display text-[2.6rem] sm:text-6xl lg:text-[4.1rem] mb-7">
                {cfg.hero.title}
              </h1>

              <p data-rise className="text-lg sm:text-xl leading-relaxed max-w-2xl" style={{ animationDelay: "140ms", color: "rgba(255,255,255,0.74)" }}>
                {cfg.hero.intro}
              </p>
            </div>

            {/* Colonne offre */}
            <div data-rise style={{ animationDelay: "280ms" }} className="bg-white rounded-[4px] p-8 sm:p-9">
              <Eyebrow>{cfg.offer.eyebrow}</Eyebrow>
              <div className="flex items-baseline gap-2 mt-5 mb-1">
                <span className="display num text-[4.5rem] leading-none">{cfg.offer.price}</span>
                <span className="display text-2xl" style={{ color: "var(--muted)" }}>€ TTC</span>
              </div>
              <p className="text-sm mb-7" style={{ color: "var(--muted)" }}>
                {cfg.offer.priceNote}
              </p>
              <CTA onClick={openCalendly} className="w-full justify-center">
                {cfg.ctaLabel}
              </CTA>
              <ul className="mt-7 pt-7 border-t rule space-y-3">
                {cfg.offer.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--ink-soft)" }}>
                    <span style={{ color: "var(--ok)" }} className="mt-0.5 flex-shrink-0"><Icon name="check" className="w-4 h-4" /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bandeau fiche formation */}
        <div className="relative z-10 border-t" style={{ borderColor: "rgba(255,255,255,0.14)", backgroundColor: "rgba(255,255,255,0.04)" }}>
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4">
            {cfg.fiche.map((f, i) => (
              <div
                key={f.value}
                className={`py-6 lg:px-7 ${i % 2 === 1 ? "pl-6 border-l" : ""} ${i > 0 ? "lg:border-l" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""}`}
                style={{ borderColor: "rgba(255,255,255,0.14)" }}
              >
                <span style={{ color: "var(--accent)" }} className="inline-block mb-2.5">
                  <Icon name={f.icon} className="w-[18px] h-[18px]" />
                </span>
                <p className="display text-lg text-white leading-tight">{f.value}</p>
                <p className="text-[12.5px] leading-snug mt-1" style={{ color: "rgba(255,255,255,0.55)" }}>{f.label}</p>
              </div>
            ))}
          </div>
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-6">
            <a
              href={QUALIOPI_CERT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-slide text-xs font-semibold"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              Voir le certificat Qualiopi
            </a>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Chiffres */}
      <section className="border-b rule" style={{ backgroundColor: "var(--paper-2)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-3">
            {stats.map((s, i) => (
              <div
                key={s.l}
                className={`py-9 px-2 sm:px-6 ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} rule`}
              >
                <p className="display num text-4xl mb-1.5">{s.v}</p>
                <p className="text-[13px] leading-snug" style={{ color: "var(--muted)" }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Soutiens */}
      <section className="py-12 px-5 sm:px-8 border-b rule">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-[10px] uppercase tracking-[0.2em] mb-8" style={{ color: "var(--muted)" }}>
            La FNAE siège dans les instances nationales
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-7">
            {INSTANCES.map((logo) => (
              <img key={logo.alt} src={logo.src} alt={logo.alt} loading="lazy" decoding="async" className="h-9 object-contain transition-all duration-500 hover:opacity-100" style={{ filter: "grayscale(100%)", opacity: 0.45 }} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Le manque */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-14">
            <Eyebrow>{cfg.pain.eyebrow}</Eyebrow>
            <h2 className="display text-4xl sm:text-5xl mt-5 mb-6">
              {cfg.pain.title}
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              {cfg.pain.lead}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-14 gap-y-px">
            {cfg.pain.items.map((item) => (
              <div key={item.title} className="py-7 border-b rule flex gap-5">
                <span className="flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }}>
                  <Icon name={item.icon} className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="display text-xl mb-2">{item.title}</h3>
                  <p className="text-[14.5px] leading-relaxed" style={{ color: "var(--muted)" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 text-lg leading-snug max-w-2xl">
            {cfg.pain.outro}
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Mode d'emploi */}
      <section className="py-24 px-5 sm:px-8 border-y rule" style={{ backgroundColor: "var(--paper-2)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-14">
            <Eyebrow>{cfg.steps.eyebrow}</Eyebrow>
            <h2 className="display text-4xl sm:text-5xl mt-5 mb-6">{cfg.steps.title}</h2>
            <p className="text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              {cfg.steps.lead}
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-px" style={{ backgroundColor: "var(--line)" }}>
            {cfg.steps.items.map((step, i) => (
              <div key={step.title} className="bg-white p-8">
                <p className="num text-[11px] font-semibold tracking-[0.18em] mb-5" style={{ color: "var(--accent)" }}>
                  ÉTAPE {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="display text-xl mb-3">{step.title}</h3>
                <p className="text-[14.5px] leading-relaxed" style={{ color: "var(--muted)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Programme */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <Eyebrow>{cfg.programme.eyebrow}</Eyebrow>
            <h2 className="display text-4xl sm:text-5xl mt-5 mb-6">
              {cfg.programme.title}
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              {cfg.programme.lead}
            </p>
          </div>

          <div className={`grid gap-4 ${cfg.programme.gridClass ?? "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {cfg.programme.modules.map((mod, i) => (
              <article key={mod.title} className="lift bg-white border rule rounded-[3px] p-6 flex flex-col">
                <p className="num text-[11px] font-semibold tracking-[0.18em] pb-4 mb-4 border-b rule" style={{ color: "var(--muted)" }}>
                  {unit} {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="display text-xl mb-3">{mod.title}</h3>
                <p className="text-[13.5px] leading-relaxed flex-1" style={{ color: "var(--muted)" }}>{mod.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 bg-white border rule rounded-[3px] p-8 sm:p-10">
            <h3 className="display text-2xl mb-7">{cfg.programme.benefitsTitle}</h3>
            <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-4">
              {cfg.programme.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-[14.5px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  <span style={{ color: "var(--ok)" }} className="mt-0.5 flex-shrink-0"><Icon name="check" className="w-4 h-4" /></span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 text-center sm:text-left">
            <CTA onClick={openCalendly}>{cfg.ctaLabel}</CTA>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Pourquoi la FNAE Academy */}
      <section className="py-24 px-5 sm:px-8 border-y rule" style={{ backgroundColor: "var(--paper-2)" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Notre approche</Eyebrow>
            <h2 className="display text-4xl sm:text-5xl mt-5">
              Pourquoi choisir une formation<br className="hidden sm:block" /> avec la FNAE Academy ?
            </h2>
          </div>
          <div className="space-y-4">
            {whyAcademy.map((item) => (
              <article key={item.title} className="lift bg-white border rule rounded-[3px] p-7 sm:p-8">
                <h3 className="display text-xl sm:text-2xl mb-3">{item.title}</h3>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Légitimité */}
      <section className="grain relative overflow-hidden py-24 px-5 sm:px-8" style={{ backgroundColor: "var(--ink)" }}>
        <div className="relative z-10 max-w-5xl mx-auto text-white">
          <div className="max-w-2xl mb-14">
            <h2 className="display text-4xl sm:text-5xl">
              Vous vous formez avec la fédération qui défend les auto-entrepreneurs
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-10">
            {legitimacy.map((item) => (
              <div key={item.title} className="pt-6 border-t" style={{ borderColor: "rgba(255,255,255,0.22)" }}>
                <span style={{ color: "var(--accent)" }} className="inline-block mb-4"><Icon name={item.icon} className="w-6 h-6" /></span>
                <h3 className="display text-xl mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.62)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Avis */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <Eyebrow>Ils ont suivi la formation</Eyebrow>
              <h2 className="display text-4xl sm:text-5xl mt-5">Ce qu&apos;en disent nos apprenants</h2>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="display text-2xl">9,8/10</span>
              <span className="text-sm" style={{ color: "var(--muted)" }}>· 100 % recommandent</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cfg.testimonials.map((t) => (
              <figure key={t.name} className="lift bg-white border rule rounded-[3px] p-7 flex flex-col">
                <span className="display text-5xl leading-none mb-4" style={{ color: "var(--accent)" }} aria-hidden="true">“</span>
                <blockquote className="text-[14.5px] leading-relaxed flex-1" style={{ color: "var(--ink-soft)" }}>{t.text}</blockquote>
                <figcaption className="mt-7 pt-5 border-t rule">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{t.date}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Tarif */}
      <section id="tarif" className="py-24 px-5 sm:px-8 border-y rule" style={{ backgroundColor: "var(--paper-2)" }}>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-16 items-start">
          <div>
            <Eyebrow>Tarif</Eyebrow>
            <h2 className="display text-4xl sm:text-5xl mt-5 mb-6">
              {cfg.pricing.title}
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
              {cfg.pricing.lead}
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href={QUALIOPI_CERT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-slide text-sm font-semibold"
                style={{ color: "var(--blue)" }}
              >
                Voir le certificat Qualiopi
              </a>
              {cfg.programmeUrl ? (
                <a
                  href={cfg.programmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-slide text-sm font-semibold"
                  style={{ color: "var(--blue)" }}
                >
                  Télécharger le programme détaillé
                </a>
              ) : null}
            </div>
          </div>

          <div className="bg-white border rule rounded-[3px] p-8 sm:p-9">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="display num text-6xl leading-none">{cfg.pricing.price}</span>
              <span className="display text-xl" style={{ color: "var(--muted)" }}>€ TTC</span>
            </div>
            <p className="text-[13px] mb-7" style={{ color: "var(--muted)" }}>
              {cfg.pricing.priceNote}
            </p>
            <ul className="space-y-3.5 mb-8">
              {cfg.pricing.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--ink-soft)" }}>
                  <span style={{ color: "var(--ok)" }} className="mt-0.5 flex-shrink-0"><Icon name="check" className="w-4 h-4" /></span>
                  {item}
                </li>
              ))}
            </ul>
            <CTA onClick={openCalendly} className="w-full justify-center">
              {cfg.ctaLabel}
            </CTA>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- FAQ */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[0.6fr_1fr] gap-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 self-start">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 className="display text-4xl mt-5 mb-6">Tout ce qu&apos;il faut savoir avant de vous inscrire</h2>
            <a href={PHONE_HREF} onClick={trackPhoneClick} className="underline-slide text-sm font-semibold" style={{ color: "var(--blue)" }}>
              Une autre question ? {PHONE}
            </a>
          </div>
          <div className="border-t rule">
            {cfg.faqs.map((faq) => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- CTA final */}
      <section className="grain relative overflow-hidden py-24 px-5 sm:px-8" style={{ backgroundColor: "var(--accent)" }}>
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <h2 className="display text-4xl sm:text-5xl mb-5">
            {cfg.final.title}
          </h2>
          <p className="text-lg leading-relaxed mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.85)" }}>
            {cfg.final.lead}
          </p>
          <CTA onClick={openCalendly} variant="light" className="text-base">
            {cfg.ctaLabel}
          </CTA>
          <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-y-2 sm:gap-x-8 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
            <span>Organisme de formation certifié Qualiopi</span>
            <span>Animée par les formateurs experts de la FNAE</span>
            <span>9,8/10 · 100 % recommandent</span>
          </div>
          <p className="mt-8 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
            Une question ?{" "}
            <a
              href={PHONE_HREF}
              onClick={trackPhoneClick}
              className="underline underline-offset-2 hover:text-white transition"
            >
              {PHONE}
            </a>{" "}
            · Une réponse sous 24h ouvrées.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Footer */}
      <footer className="py-12 pb-28 sm:pb-12 px-5 sm:px-8" style={{ backgroundColor: "var(--ink)" }}>
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-7 text-sm">
            <img src="/logos/fnae-logo-blanc.png" alt="FNAE" loading="lazy" decoding="async" className="h-10 w-auto" />
            <div className="flex flex-wrap justify-center gap-x-7 gap-y-3 items-center" style={{ color: "rgba(255,255,255,0.6)" }}>
              <a href="/mentions-legales" className="underline-slide">Mentions légales</a>
              <a href="/politique-de-confidentialite" className="underline-slide">Confidentialité</a>
              <a href="/cgv" className="underline-slide">CGV</a>
              <a href="/cgu" className="underline-slide">CGU</a>
              <a href="/reglement-interieur" className="underline-slide">Règlement intérieur</a>
              <a href="/contact" className="underline-slide">Contact</a>
            </div>
          </div>
          <p className="text-xs leading-relaxed max-w-4xl" style={{ color: "rgba(255,255,255,0.45)" }}>
            SAS FNAE Academy · Déclaration d&apos;activité enregistrée sous le numéro 11788786378 auprès du préfet de région d&apos;Île-de-France · SIRET 90087338100025 · Cet enregistrement ne vaut pas agrément de l&apos;État · FNAE Academy est certifiée Qualiopi. La certification qualité a été délivrée au titre de la catégorie d&apos;actions suivante : actions de formation (<a href={QUALIOPI_CERT_URL} target="_blank" rel="noopener noreferrer" className="underline-slide">voir le certificat Qualiopi</a>) · Formations adaptées aux handicaps.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            © 2009 – 2026 FNAE Academy
          </p>
        </div>
      </footer>

      {/* ------------------------------------------- Barre sticky mobile (CTA) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 sm:hidden border-t p-3"
        style={{ backgroundColor: "var(--ink)", borderColor: "rgba(255,255,255,0.14)" }}
      >
        <button
          type="button"
          onClick={openCalendly}
          style={{ backgroundColor: "var(--accent)" }}
          className="w-full text-white font-semibold py-3.5 rounded-[3px] text-sm hover:opacity-90 transition"
        >
          {cfg.ctaLabel}
        </button>
      </div>
    </div>
  );
}

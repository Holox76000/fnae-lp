"use client";

import { useEffect, useRef } from "react";

/** Pixel Meta des LP : un seul ID pour toutes les pages. */
export const META_PIXEL_ID = "3020497201339683";

/**
 * Bras du test A/B en cours, posé par le script `beforeInteractive` de la LP.
 * `null` sur les pages sans test. Joint à chaque événement pour que l'analyse
 * se fasse sur l'affectation réelle et non sur une reconstruction a posteriori.
 */
function abVariant(): string | null {
  const v = (window as unknown as { __fnaeAb?: string }).__fnaeAb;
  return v === "A" || v === "B" ? v : null;
}

/** Événement dataLayer, consommé par les deux containers GTM. */
export function pushEvent(name: string, params?: Record<string, unknown>) {
  const w = window as { dataLayer?: object[] };
  const ab = abVariant();
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...(ab ? { ab_headline: ab } : {}), ...params });
}

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...a: unknown[]) => void;
  queue?: unknown[];
  push?: unknown;
  loaded?: boolean;
  version?: string;
};

type PixelWindow = {
  fbq?: Fbq;
  _fbq?: Fbq;
  __fnaePageViewSent?: boolean;
};

/**
 * Charge le pixel si besoin, l'initialise, et envoie le PageView une seule
 * fois par chargement de page. Idempotent : appelable autant de fois qu'on
 * veut, depuis n'importe quelle LP.
 *
 * Deux pièges que cette fonction existe pour éviter — les deux ont coûté la
 * mesure de l'arrivée sur la LP CE (11 `landing_page_view` relevés par Meta
 * pour 14 717 clics lien entre le 1er octobre et le 9 décembre 2026) :
 *
 * 1. `window.fbq` existe souvent déjà, posé par un container GTM, sans
 *    qu'aucun PageView ne soit parti pour notre pixel. Sortir en voyant
 *    `fbq` défini — ce que faisait chaque LP — revient à ne jamais compter
 *    l'arrivée. On envoie donc le PageView dans tous les cas, et c'est le
 *    drapeau `__fnaePageViewSent` qui garantit l'unicité, pas la présence
 *    de `fbq`.
 * 2. Différer le chargement à `requestIdleCallback` sur une page dont la
 *    majorité des visiteurs mobiles repartent en quelques secondes perd la
 *    quasi-totalité des arrivées, et laisse GTM gagner la course au point 1.
 *    Le script est `async` et injecté après l'hydratation : il ne concurrence
 *    déjà pas le rendu, attendre l'inactivité n'achète rien.
 *
 * `trackSingle` cible explicitement notre pixel : si un container GTM en
 * initialise un autre, les événements ne partent pas en double.
 */
export function ensurePixel() {
  const w = window as unknown as PixelWindow;

  if (!w.fbq) {
    const f = function (...args: unknown[]) {
      if (f.callMethod) f.callMethod(...args);
      else f.queue?.push(args);
    } as Fbq;
    f.push = f;
    f.loaded = true;
    f.version = "2.0";
    f.queue = [];
    w.fbq = w._fbq = f;

    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
  }

  // `init` est idempotent pour un même ID : sûr même si GTM l'a déjà fait.
  // Les événements envoyés avant l'arrivée de fbevents.js sont mis en file
  // par le stub et rejoués au chargement, rien n'est perdu.
  w.fbq("init", META_PIXEL_ID);

  if (!w.__fnaePageViewSent) {
    w.__fnaePageViewSent = true;
    const ab = abVariant();
    if (ab) {
      w.fbq("trackSingle", META_PIXEL_ID, "PageView", { ab_headline: ab });
      // Événement dédié : donne un dénominateur propre (une affectation par
      // chargement) sans dépendre du mapping GTM des autres événements.
      pushEvent("ab_assigned");
    } else {
      w.fbq("trackSingle", META_PIXEL_ID, "PageView");
    }
  }
}

/**
 * Pixel Meta en direct : ne dépend pas du mapping GTM.
 * Garantit l'init avant l'envoi, pour qu'un clic sur une page où le pixel
 * n'aurait pas encore été initialisé ne parte pas dans le vide.
 */
export function fbqTrack(name: string, params?: Record<string, unknown>) {
  ensurePixel();
  const w = window as unknown as PixelWindow;
  if (typeof w.fbq !== "function") return;
  const ab = abVariant();
  const full = ab ? { ab_headline: ab, ...params } : params;
  if (full) w.fbq("trackSingle", META_PIXEL_ID, name, full);
  else w.fbq("trackSingle", META_PIXEL_ID, name);
}

/** Les deux canaux à la fois : dataLayer (GTM) et pixel en direct. */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  pushEvent(name, params);
  fbqTrack(name, params);
}

/**
 * ViewContent, une seule fois par chargement, quand la moitié de la page a
 * été parcourue. Les pages courtes atteignent ce seuil dès l'ouverture : on
 * laisse un court délai pour que la mise en page soit stabilisée (polices,
 * images) avant de mesurer `scrollHeight`.
 */
export function useViewContent(contentName: string) {
  const sentRef = useRef(false);

  useEffect(() => {
    const check = () => {
      if (sentRef.current) return;
      const total = document.body.scrollHeight;
      if (total <= 0) return;
      if ((window.scrollY + window.innerHeight) / total < 0.5) return;

      sentRef.current = true;
      trackEvent("ViewContent", { content_name: contentName });
      window.removeEventListener("scroll", check);
    };

    const initial = window.setTimeout(check, 300);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener("scroll", check);
    };
  }, [contentName]);
}

/**
 * Le seul point d'entrée des LP : pixel chargé, PageView envoyé à l'arrivée,
 * ViewContent à mi-page. Remplace le bloc `useEffect` d'init dupliqué dans
 * chaque page.
 */
export function usePixel(contentName: string) {
  useEffect(() => {
    ensurePixel();
  }, []);

  useViewContent(contentName);
}

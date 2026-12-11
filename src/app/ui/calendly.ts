"use client";

import { useCallback, useEffect } from "react";
import { fbqTrack, pushEvent } from "./tracking";

/** Calendly unique de la FNAE Academy, partagé par les LP formation. */
export const CALENDLY_URL = "https://calendly.com/fnaeacademy/preparez-votre-formation";

export const QUALIOPI_CERT_URL =
  "https://www.formation-autoentrepreneur.fr/wp-content/uploads/2025/08/Reedition-certificat-nveau-NDA-08-2025-FNAE-ACADEMY.pdf";

// ─── Attribution Calendly ─────────────────────────────────────────────────
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

const UTM_STORE_KEY = "fnae_utm";

// Les UTM sont mémorisés au premier chargement : le popup Calendly peut être
// ouvert après une navigation qui aurait perdu la query string.
function getUtms(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) fromUrl[key] = value;
  }
  try {
    if (Object.keys(fromUrl).length > 0) {
      sessionStorage.setItem(UTM_STORE_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const stored = sessionStorage.getItem(UTM_STORE_KEY);
    return stored ? (JSON.parse(stored) as Record<string, string>) : {};
  } catch {
    return fromUrl;
  }
}

// Construit l'URL Calendly avec les UTM : Calendly les stocke sur la fiche de
// l'invité, ce qui rend le RDV rattachable à sa campagne dans le CRM.
function buildCalendlyUrl(): string {
  const url = new URL(CALENDLY_URL);
  for (const [key, value] of Object.entries(getUtms())) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}

/**
 * Assets Calendly + écoute des conversions, puis popup traçé.
 *
 * `contentName` distingue les LP entre elles dans Meta et GTM : le Calendly
 * est le même pour les quatre formations, c'est ce paramètre qui dit laquelle
 * a produit le rendez-vous.
 */
export function useCalendly(contentName: string) {
  useEffect(() => {
    pushEvent("PageView");

    // Charger les assets Calendly
    if (!document.querySelector('link[href*="calendly.com/assets/external/widget.css"]')) {
      const link = document.createElement("link");
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    if (!document.querySelector('script[src*="calendly.com/assets/external/widget.js"]')) {
      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.head.appendChild(script);
    }

    // Tracking Calendly : event_scheduled (= RDV pris) → event Meta "Schedule"
    const handleMessage = (e: MessageEvent) => {
      // Seul le widget Calendly peut déclencher une conversion
      if (e.origin !== "https://calendly.com") return;
      if (typeof e.data !== "object" || !e.data) return;
      const evt = (e.data as { event?: string }).event;
      if (typeof evt !== "string" || evt.indexOf("calendly") !== 0) return;

      const calendlyEvent = evt.split(".")[1];

      // Pas de push générique "calendly" ici : un des containers GTM écoute déjà
      // les postMessage Calendly et pousse exactement le même event (vérifié en
      // navigateur sur toutes les LP) — le dupliquer ferait double-déclencher
      // tout tag branché dessus.
      if (calendlyEvent === "event_scheduled") {
        // Event standard Meta pour une prise de rendez-vous
        pushEvent("Schedule", { content_name: contentName, source: "calendly" });
        fbqTrack("Schedule", { content_name: contentName, source: "calendly" });
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [contentName]);

  const openCalendly = useCallback(() => {
    pushEvent("Lead", { content_name: contentName, form_type: "calendly_popup" });
    const url = buildCalendlyUrl();
    const w = window as unknown as {
      Calendly?: { initPopupWidget: (opts: { url: string }) => void };
    };
    if (w.Calendly) {
      w.Calendly.initPopupWidget({ url });
    } else {
      // Fallback : ouvrir le calendrier dans un nouvel onglet si le script n'a pas chargé
      window.open(url, "_blank", "noopener");
    }
  }, [contentName]);

  const trackPhoneClick = useCallback(() => {
    pushEvent("Contact", { content_name: contentName, contact_type: "phone" });
  }, [contentName]);

  return { openCalendly, trackPhoneClick };
}

import { getStore } from "@netlify/blobs";

/**
 * Collecte du test A/B, stockée chez nous (Netlify Blobs) plutôt que dans GA4.
 *
 * GTM ne transmet aucun de nos événements custom à GA4 : ni `ab_assigned`, ni
 * `ViewContent`. Plutôt que d'attendre un branchement GTM auquel nous n'avons
 * pas accès, la LP envoie ses événements ici et nous tenons nos propres
 * compteurs.
 *
 * Écriture append-only : une clé par événement, corps vide, le comptage se fait
 * en listant les préfixes. Un compteur incrémenté par lecture-modification-
 * écriture perdrait des événements lors d'écritures concurrentes, et la perte
 * ne serait pas répartie également entre les deux bras — elle toucherait plus
 * le bras qui reçoit le plus de trafic au même instant, donc elle biaiserait
 * précisément ce qu'on cherche à mesurer.
 *
 *   POST /.netlify/functions/ab   {"v":"A|B","e":"<event>"}
 *   GET  /.netlify/functions/ab   -> agrégats JSON
 */

const STORE = "ab-headline";
const VARIANTS = new Set(["A", "B"]);
// Liste fermée : une clé d'événement arbitraire permettrait à n'importe qui de
// faire grossir le store indéfiniment.
const EVENTS = new Set(["assigned", "cta_hero", "cta_header", "cta_page", "viewcontent"]);

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req) => {
  // Cohérence forte : par défaut `list()` est éventuellement cohérent et
  // accuse jusqu'à ~80 s de retard — mesuré en production. Sur une lecture
  // manuelle et rare, la latence supplémentaire ne coûte rien ; lire des
  // chiffres périmés en croyant arbitrer un test, si.
  const store = getStore({ name: STORE, consistency: "strong" });

  if (req.method === "POST") {
    // Refus uniquement quand l'origine est présente et étrangère : une origine
    // absente n'est pas rejetée, sinon on perdrait des événements légitimes sur
    // les navigateurs qui ne l'envoient pas en same-origin. Ça n'arrête pas un
    // curl, mais ça ferme l'abus depuis un autre site.
    const origin = req.headers.get("origin");
    if (origin && new URL(origin).hostname !== new URL(req.url).hostname) {
      return json({ ok: false, error: "bad origin" }, 403);
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return json({ ok: false, error: "bad json" }, 400);
    }

    const v = String(body?.v ?? "");
    const e = String(body?.e ?? "");
    if (!VARIANTS.has(v) || !EVENTS.has(e)) return json({ ok: false, error: "bad params" }, 400);

    const day = new Date().toISOString().slice(0, 10);
    const id = crypto.randomUUID();
    await store.set(`v1/${day}/${v}/${e}/${id}`, "");
    return json({ ok: true });
  }

  if (req.method === "GET") {
    const counts = {};
    let total = 0;
    for await (const page of store.list({ prefix: "v1/", paginate: true })) {
      for (const blob of page.blobs) {
        const [, day, v, e] = blob.key.split("/");
        if (!day || !v || !e) continue;
        counts[day] ??= {};
        counts[day][v] ??= {};
        counts[day][v][e] = (counts[day][v][e] ?? 0) + 1;
        total++;
      }
    }

    // Cumul tous jours confondus : c'est sur lui que se lit le résultat, le
    // détail par jour ne sert qu'à repérer une anomalie de diffusion.
    const totaux = {};
    for (const jour of Object.values(counts)) {
      for (const [v, evts] of Object.entries(jour)) {
        totaux[v] ??= {};
        for (const [e, n] of Object.entries(evts)) totaux[v][e] = (totaux[v][e] ?? 0) + n;
      }
    }
    for (const v of Object.keys(totaux)) {
      const a = totaux[v].assigned ?? 0;
      totaux[v].taux_cta_hero = a ? +((100 * (totaux[v].cta_hero ?? 0)) / a).toFixed(2) : null;
    }

    return json({ evenements: total, totaux, par_jour: counts });
  }

  return json({ ok: false, error: "method not allowed" }, 405);
};

export const config = { path: "/api/ab" };

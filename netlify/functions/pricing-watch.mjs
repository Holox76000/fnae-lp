import schedule from "../../config/pricing.json";

/**
 * Applique automatiquement les changements de tarif datés.
 *
 * Les pages sont en export statique : le prix est figé dans le HTML au moment
 * du build. Franchir une échéance ne suffit donc pas, il faut reconstruire.
 * Cette fonction tourne toutes les heures, compare le prix réellement servi en
 * production au prix attendu pour maintenant, et déclenche une reconstruction
 * quand les deux divergent.
 *
 * Comparer au HTML en ligne plutôt que mémoriser « j'ai déjà déclenché » rend
 * la fonction auto-réparatrice : si une reconstruction échoue, si quelqu'un
 * redéploie un ancien commit, ou si une échéance est ajoutée après coup, le
 * prochain passage corrige. Et il n'y a pas d'état à maintenir.
 *
 * Le calendrier est lu depuis config/pricing.json, le même fichier que les
 * pages : la fonction ne peut pas diverger de ce qui est affiché.
 *
 * Cadence horaire, et non quotidienne : une bascule au 1er janvier à minuit
 * heure de Paris laisserait sinon jusqu'à 24 h d'écart entre le prix affiché
 * sur la LP et celui facturé au paiement. Là, la fenêtre est d'environ trois
 * minutes, le temps de la reconstruction.
 */

const PAGE = "https://lp.fnae.fr/lp-ce-auto-entrepreneur/";
const SENTINELLE = /<meta name="fnae-essentiel-annuel" content="(\d+)"/;

function prixAttendu(now) {
  let prix = schedule.essentielAnnuel[0].prix;
  for (const e of schedule.essentielAnnuel) {
    if (now >= new Date(e.from)) prix = e.prix;
  }
  return prix;
}

export default async () => {
  const attendu = prixAttendu(new Date());

  // Paramètre anti-cache : sans lui, le CDN peut servir une copie d'avant la
  // dernière reconstruction et la fonction déclencherait un build en boucle.
  const res = await fetch(`${PAGE}?pricing-watch=${Date.now()}`, {
    headers: { "cache-control": "no-cache" },
  });
  if (!res.ok) {
    console.error(`page injoignable (${res.status}), aucune action`);
    return;
  }

  const m = SENTINELLE.exec(await res.text());
  const enLigne = m ? Number(m[1]) : null;

  // Sentinelle absente : on ne sait pas ce qui est servi. Ne rien faire plutôt
  // que de reconstruire à chaque passage sur une page qui ne la porte pas.
  if (enLigne === null) {
    console.error("sentinelle de prix absente du HTML, aucune action");
    return;
  }

  if (enLigne === attendu) {
    console.log(`prix a jour (${attendu} EUR), rien a faire`);
    return;
  }

  const hook = process.env.BUILD_HOOK_URL;
  if (!hook) {
    console.error("BUILD_HOOK_URL absent, reconstruction impossible");
    return;
  }

  const build = await fetch(hook, { method: "POST" });
  console.log(
    `prix en ligne ${enLigne} EUR, attendu ${attendu} EUR -> reconstruction ${build.ok ? "declenchee" : "REFUSEE (" + build.status + ")"}`,
  );
};

export const config = { schedule: "0 * * * *" };

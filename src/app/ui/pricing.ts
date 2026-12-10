import schedule from "../../../config/pricing.json";

type Echeance = { from: string; prix: number };

/**
 * Tarifs datés, résolus à la construction.
 *
 * Les pages sont en export statique : ce qui est calculé ici est figé dans le
 * HTML au moment du build. Un changement de prix ne s'applique donc qu'à la
 * reconstruction suivante — c'est `netlify/functions/pricing-watch.mjs` qui la
 * déclenche quand une échéance est franchie.
 */

function resoudre(echeances: Echeance[], now: Date): number {
  // Les échéances sont triées : la dernière dont la date est passée gagne.
  let prix = echeances[0].prix;
  for (const e of echeances) {
    if (now >= new Date(e.from)) prix = e.prix;
  }
  return prix;
}

/** Date de la prochaine échéance à venir, `null` s'il n'y en a plus. */
export function prochainChangement(now: Date = new Date()): string | null {
  const a_venir = (schedule.essentielAnnuel as Echeance[])
    .map((e) => e.from)
    .filter((from) => new Date(from) > now)
    .sort();
  return a_venir[0] ?? null;
}

export function essentielAnnuel(now: Date = new Date()): number {
  return resoudre(schedule.essentielAnnuel as Echeance[], now);
}

/**
 * Équivalent mensuel affiché à côté du tarif annuel, en français.
 * 15 € → « 1,25 », 18 € → « 1,50 ». Deux décimales toujours, parce que
 * « 1,5 € / mois » à côté d'un prix se lit comme une coquille.
 */
export function essentielMensuelEquivalent(now: Date = new Date()): string {
  return (essentielAnnuel(now) / 12).toFixed(2).replace(".", ",");
}

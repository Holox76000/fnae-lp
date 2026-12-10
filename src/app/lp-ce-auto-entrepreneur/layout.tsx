import { essentielAnnuel, prochainChangement } from "../ui/pricing";

/**
 * Sentinelle de prix : expose dans le HTML le tarif effectivement figé au
 * build, et la prochaine échéance connue. `netlify/functions/pricing-watch`
 * les relit en production pour savoir si une reconstruction est nécessaire.
 * Sans ça, la fonction devrait redéclarer le calendrier de son côté et les
 * deux finiraient par diverger.
 */
export const metadata = {
  other: {
    "fnae-essentiel-annuel": String(essentielAnnuel()),
    "fnae-prochain-changement": prochainChangement() ?? "aucun",
  },
};

/**
 * Affectation du bras A/B avant le premier paint.
 *
 * Balise `<script>` brute et non `next/script` : depuis un layout imbriqué,
 * `strategy="beforeInteractive"` n'est pas inliné dans le <head>, Next le met
 * en file dans `__next_s` et l'exécute après l'hydratation — le bras B verrait
 * alors le titre A avant de le voir remplacé. Un script inline synchrone placé
 * avant `{children}` bloque l'analyse du document à cet endroit : `data-ab` est
 * posé avant que le <h1> n'existe, donc avant toute peinture.
 *
 * Le tirage a toujours lieu, même si `localStorage` est indisponible
 * (navigation privée, stockage bloqué) : la persistance est optionnelle, la
 * randomisation ne l'est pas. Sans ça tout ce public tomberait dans le bras A
 * et le biaiserait. Si le script échoue entièrement, aucun `data-ab` n'est posé
 * et le CSS affiche A par défaut.
 */
const ASSIGN = `(function(){
var v;
try { v = localStorage.getItem("fnae_ab_headline"); } catch (e) {}
if (v !== "A" && v !== "B") {
  v = Math.random() < 0.5 ? "A" : "B";
  try { localStorage.setItem("fnae_ab_headline", v); } catch (e) {}
}
window.__fnaeAb = v;
document.documentElement.setAttribute("data-ab", v);
})();`;

/**
 * Collecte : la LP envoie ses événements à notre propre endpoint.
 *
 * `sendBeacon` plutôt que `fetch` : le navigateur garde la requête en vol
 * pendant la navigation, donc le clic sur le CTA est compté même si la page
 * suivante se charge immédiatement. Un `fetch` serait annulé au déchargement
 * et on perdrait précisément l'événement qui porte le résultat du test.
 *
 * Script placé après `{children}` : le DOM est analysé, les liens existent, et
 * l'écouteur est en place avant qu'un clic soit humainement possible — pas de
 * dépendance à l'hydratation React.
 */
const COLLECT = `(function(){
var v = window.__fnaeAb;
if (v !== "A" && v !== "B") return;

function send(e) {
  try { navigator.sendBeacon("/api/ab", new Blob([JSON.stringify({v: v, e: e})], {type: "application/json"})); } catch (err) {}
}

// Ce layout couvre aussi /choix. Sans ce filtre, une visite compterait deux
// affectations — une sur la LP, une sur /choix — et le dénominateur du taux
// de clic serait gonflé par les gens qui ont justement clique.
if (location.pathname.indexOf("/choix") === -1) send("assigned");

var hero = document.querySelector("section.grain");
document.addEventListener("click", function (ev) {
  var a = ev.target && ev.target.closest ? ev.target.closest("a") : null;
  if (!a || a.href.indexOf("/lp-ce-auto-entrepreneur/choix") === -1) return;
  var zone = hero && hero.contains(a) ? "cta_hero" : (a.closest("header") ? "cta_header" : "cta_page");
  send(zone);
}, true);
})();`;

export default function CELayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ASSIGN }} />
      {children}
      <script dangerouslySetInnerHTML={{ __html: COLLECT }} />
    </>
  );
}

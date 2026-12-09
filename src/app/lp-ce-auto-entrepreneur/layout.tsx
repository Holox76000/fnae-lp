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

export default function CELayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ASSIGN }} />
      {children}
    </>
  );
}

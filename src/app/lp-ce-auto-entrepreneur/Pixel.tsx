"use client";

import { usePixel } from "../ui/tracking";

/**
 * Pixel Meta de la LP : PageView à l'arrivée, ViewContent à mi-page.
 * Toute la logique vit dans `ui/tracking` — voir `ensurePixel` pour les
 * raisons pour lesquelles l'init n'est plus différée ici.
 *
 * La LP est rendue côté serveur : elle ne peut pas appeler de hook, d'où ce
 * composant client sans rendu.
 */
export default function Pixel({ contentName }: { contentName: string }) {
  usePixel(contentName);
  return null;
}

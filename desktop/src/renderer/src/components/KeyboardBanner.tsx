// Indicateur du mode clavier, au milieu de l'en-tête : rappelle que les
// touches partent vers la TV et affiche brièvement, en fondu, le dernier
// caractère envoyé.
export type Typed = { label: string; id: number };

export function KeyboardBanner({ typed }: { typed: Typed | null }) {
  return (
    <div className="keyboard-banner" role="status">
      {/* La clé change à chaque frappe : l'animation de fondu repart de zéro. */}
      {typed ? (
        <span key={typed.id} className="keyboard-banner__typed">
          {typed.label}
        </span>
      ) : (
        <span className="keyboard-banner__hint">Mode clavier · Échap</span>
      )}
    </div>
  );
}

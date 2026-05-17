/**
 * Gul stripe — samme uttrykk som hero/seksjoner. Full bredde uten `100vw`/translate (mindre compositor-støy på mobil).
 */
export function ForsideSectionDivider({
  spacing = "normal",
}: {
  spacing?: "normal" | "tight";
}) {
  const my =
    spacing === "tight" ? "my-6 md:my-8" : "my-9 md:my-11";

  return (
    <div className={`w-full ${my}`} role="presentation">
      <hr className="m-0 w-full border-0 border-t border-[#b58952]/35" aria-hidden />
    </div>
  );
}

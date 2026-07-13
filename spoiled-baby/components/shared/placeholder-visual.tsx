import { StitchDivider } from "./stitch-divider";

/**
 * Tijdelijke, premium ogende placeholder voor lifestyle- en productfotografie.
 * Alle echte content in de webshop verwijst hiernaar via een pad dat begint met
 * "/placeholders/" — vervang deze component simpelweg door <Image> zodra de
 * definitieve fotografie beschikbaar is; de rest van de opbouw blijft gelijk.
 */
export function PlaceholderVisual({
  label,
  className = "",
  dark = false,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
        dark ? "bg-charcoal" : "bg-gradient-to-br from-champagne via-beige to-champagne"
      } ${className}`}
    >
      <div
        className={`absolute inset-0 ${
          dark ? "opacity-[0.06]" : "opacity-[0.35]"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(200,166,106,0.5), transparent 55%), radial-gradient(circle at 75% 80%, rgba(200,166,106,0.35), transparent 50%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        <span
          className={`font-display italic text-lg md:text-xl ${
            dark ? "text-warmwhite/70" : "text-charcoal/50"
          }`}
        >
          {label}
        </span>
        <StitchDivider width={48} />
      </div>
    </div>
  );
}

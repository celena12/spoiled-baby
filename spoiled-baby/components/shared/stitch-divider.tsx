type StitchDividerProps = {
  width?: number;
  className?: string;
  animate?: boolean;
};

/**
 * Het signatuurelement van Spoiled Baby: een dun geborduurd steekje,
 * geïnspireerd op de kern van het merk — persoonlijke borduring op
 * babykleding. Wordt spaarzaam gebruikt onder eyebrows, in de footer,
 * en als hover-underline op belangrijke links, zodat het merk ook in de
 * kleinste details voelbaar is.
 */
export function StitchDivider({ width = 64, className = "", animate = false }: StitchDividerProps) {
  return (
    <svg
      width={width}
      height={10}
      viewBox={`0 0 ${width} 10`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d={`M1 5 Q ${width / 8} 1, ${width / 4} 5 T ${width / 2} 5 T ${(width * 3) / 4} 5 T ${width - 1} 5`}
        stroke="#C8A66A"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        strokeLinecap="round"
        pathLength={120}
        style={
          animate
            ? { strokeDashoffset: 120, animation: "stitchDraw 0.7s ease forwards" }
            : undefined
        }
      />
    </svg>
  );
}

import Image from "next/image";
import { PlaceholderVisual } from "./placeholder-visual";

type SmartImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

/**
 * Rendert de echte Shopify-productafbeelding zodra die beschikbaar is.
 * Tot die tijd (pad begint met "/placeholders/") tonen we een premium
 * placeholder-visual zodat de site nooit kapotte afbeeldingen toont.
 */
export function SmartImage({ src, alt, sizes = "400px", className = "", priority }: SmartImageProps) {
  if (src.startsWith("/placeholders/")) {
    return <PlaceholderVisual label={alt} className={className} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}

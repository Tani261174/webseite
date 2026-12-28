import { Artwork, type ArtVariant } from "@/components/art/Artwork";

/** Zeigt das echte Produktbild, wenn vorhanden – sonst die goldene Platzhalter-Grafik. */
export function ProductVisual({ image, art, id, alt, className }: { image?: string; art: ArtVariant; id: string; alt: string; className?: string }) {
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt={alt} loading="lazy" decoding="async" className={`object-cover ${className ?? ""}`} />;
  }
  return <Artwork variant={art} id={id} className={className} title={alt} />;
}

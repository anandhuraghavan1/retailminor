import { asset } from "@/utils/asset";

/** Shows a product photo when one exists, otherwise its emoji. */
export function ProductVisual({ image, emoji, alt, className = "" }: { image?: string; emoji: string; alt: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center overflow-hidden bg-cream ${className}`}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(image)} alt={alt} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
      ) : (
        <span role="img" aria-label={alt} className="text-[3em] transition duration-300 group-hover:scale-110">
          {emoji}
        </span>
      )}
    </div>
  );
}

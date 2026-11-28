import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { photo } from "@/lib/photos";

/** A photo from public/images by base name, filling a box of the given aspect; a placeholder if missing. */
export default function Photo({ name, alt, aspect = "aspect-[4/5]", className = "", placeholder, sizes = "(min-width: 1024px) 40vw, 100vw", priority = false, contain = false }) {
  const src = photo(name);
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-brand-50 ${aspect} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={contain ? "object-contain" : "object-cover"} />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-brand-700/70">
          <ImageIcon className="h-10 w-10" aria-hidden="true" />
          <span className="text-sm font-semibold">{placeholder}</span>
        </div>
      )}
    </div>
  );
}

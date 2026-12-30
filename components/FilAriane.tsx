import { filAriane, type Etape } from "@/lib/fil-ariane";
import { serialiserJsonLd } from "@/lib/json-ld";

/** Le fil d'Ariane d'une page, en données structurées (composant serveur). */
export function FilAriane({ locale, etapes }: { locale: string; etapes: Etape[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serialiserJsonLd({ "@context": "https://schema.org", ...filAriane(locale, etapes) }),
      }}
    />
  );
}

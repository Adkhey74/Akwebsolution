import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/i18n/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // `/en` est volontairement explorable : c'est tout l'objet de la version
        // anglaise. Les hreflang de chaque page disent à Google que ce n'est pas
        // du contenu dupliqué, mais une traduction.
        allow: "/",
        // `/_next/` ne doit PAS être bloqué : il contient le CSS, le JavaScript
        // et les images optimisées. Google a besoin de les charger pour voir la
        // page comme un visiteur.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}

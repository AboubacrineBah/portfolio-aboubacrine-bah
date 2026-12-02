import { optimizedImagePath } from "./publicAssetUrl.js";

export const SITE_ORIGIN = "https://portfolio.nexawebmali.com";

const HOME_DESCRIPTION =
  "Portfolio d’Aboubacrine BAH, développeur web basé à Bamako. Sites web, interfaces et solutions numériques utiles.";
const NOT_FOUND_DESCRIPTION =
  "Cette page est introuvable. Retrouvez le portfolio et les projets d’Aboubacrine BAH.";
const DEFAULT_IMAGE = "/images/AboubacrineBah.jpg";

export default function getPageMetadata(pathname, caseStudies) {
  const study = caseStudies.find(
    (item) => pathname === `/projets/${item.projectId}`,
  );
  const isHome = pathname === "/";
  const title = study
    ? `${study.projectName} — Étude de cas | Aboubacrine BAH`
    : isHome
      ? "Aboubacrine BAH — Développeur web full-stack à Bamako"
      : "Page introuvable | Aboubacrine BAH";
  const description =
    study?.description ?? (isHome ? HOME_DESCRIPTION : NOT_FOUND_DESCRIPTION);
  const firstImage = study?.gallery?.[0];
  const imagePath =
    typeof firstImage === "string" ? firstImage : firstImage?.src;
  const image = new URL(
    optimizedImagePath(imagePath || DEFAULT_IMAGE),
    SITE_ORIGIN,
  ).href;

  return {
    title,
    description,
    image,
    type: study ? "article" : "website",
    url: new URL(pathname, SITE_ORIGIN).href,
  };
}

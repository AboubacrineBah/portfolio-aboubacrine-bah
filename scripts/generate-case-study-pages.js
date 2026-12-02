import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import getPageMetadata from "../src/utils/pageMetadata.js";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const distPath = path.join(projectRoot, "dist");
const template = await readFile(path.join(distPath, "index.html"), "utf8");
const caseStudies = JSON.parse(
  await readFile(path.join(projectRoot, "src/data/caseStudies.json"), "utf8"),
);

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function updateMeta(html, attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${escapedKey}"\\s+content="[^"]*"\\s*\\/?>`,
    "s",
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing meta tag: ${attribute}="${key}"`);
  }

  return html.replace(
    pattern,
    `<meta ${attribute}="${key}" content="${escapeAttribute(value)}" />`,
  );
}

async function renderPage(study) {
  const route = `/projets/${study.projectId}`;
  const metadata = getPageMetadata(route, caseStudies);
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeAttribute(metadata.title)}</title>`,
  );

  for (const [attribute, key, value] of [
    ["name", "description", metadata.description],
    ["property", "og:type", metadata.type],
    ["property", "og:title", metadata.title],
    ["property", "og:description", metadata.description],
    ["property", "og:image", metadata.image],
    ["property", "og:url", metadata.url],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", metadata.title],
    ["name", "twitter:description", metadata.description],
    ["name", "twitter:image", metadata.image],
  ]) {
    html = updateMeta(html, attribute, key, value);
  }

  const canonicalPattern = /<link rel="canonical" href="[^"]*"\s*\/?>/;
  if (!canonicalPattern.test(html)) {
    throw new Error("Missing canonical link");
  }
  html = html.replace(
    canonicalPattern,
    `<link rel="canonical" href="${escapeAttribute(metadata.url)}" />`,
  );

  const outputDirectory = path.join(distPath, "projets", study.projectId);
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(path.join(outputDirectory, "index.html"), html);
}

async function removeOriginalImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const webpNames = new Set(
    entries
      .filter((entry) => entry.isFile() && /\.webp$/i.test(entry.name))
      .map((entry) => entry.name.toLowerCase()),
  );

  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await removeOriginalImages(entryPath);
        return;
      }

      if (!/\.(?:jpe?g|png)$/i.test(entry.name)) return;
      const webpName = entry.name
        .replace(/\.(?:jpe?g|png)$/i, ".webp")
        .toLowerCase();
      if (webpNames.has(webpName)) await unlink(entryPath);
    }),
  );
}

await Promise.all(caseStudies.map(renderPage));
await removeOriginalImages(path.join(distPath, "images"));

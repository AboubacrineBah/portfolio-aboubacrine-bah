import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import publicAssetUrl, {
  optimizedImagePath,
} from "../src/utils/publicAssetUrl.js";

async function readJson(pathname) {
  return JSON.parse(await readFile(new URL(pathname, import.meta.url), "utf8"));
}

const [projects, caseStudies] = await Promise.all([
  readJson("../src/data/projects.json"),
  readJson("../src/data/caseStudies.json"),
]);

const availableVisuals = new Set(["vitrine", "dashboard", "store"]);

test("projects have unique ids and the fields required by the portfolio", () => {
  assert.ok(Array.isArray(projects) && projects.length > 0);

  const ids = projects.map((project) => project.id);
  assert.equal(new Set(ids).size, ids.length);

  for (const project of projects) {
    assert.ok(project.title);
    assert.ok(project.category);
    assert.ok(project.description);
    assert.ok(Array.isArray(project.tags) && project.tags.length > 0);
  }
});

test("each project uses a visual supported by ProjectVisual", () => {
  for (const project of projects) {
    assert.ok(
      availableVisuals.has(project.visual),
      `Unsupported visual: ${project.visual}`,
    );
  }
});

test("public asset URLs include the deployment base path", () => {
  assert.equal(
    publicAssetUrl("/images/project.png", "/portfolio-aboubacrine-bah/"),
    "/portfolio-aboubacrine-bah/images/project.webp",
  );
  assert.equal(
    publicAssetUrl("/images/project.jpeg", "/"),
    "/images/project.webp",
  );
  assert.equal(
    publicAssetUrl("https://example.com/image.png", "/"),
    "https://example.com/image.png",
  );
});

test("all portfolio images have an optimized WebP asset", async () => {
  const publicDirectory = fileURLToPath(new URL("../public/", import.meta.url));
  const images = new Set([
    ...projects.map((project) => project.image),
    ...caseStudies.flatMap((study) =>
      study.gallery.map((image) =>
        typeof image === "string" ? image : image.src,
      ),
    ),
    "/images/AboubacrineBah.jpg",
  ]);

  for (const image of images) {
    const optimizedPath = optimizedImagePath(image).replace(/^\/+/, "");
    await access(path.join(publicDirectory, optimizedPath));
  }
});

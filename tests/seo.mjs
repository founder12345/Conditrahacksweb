import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const output = ".next/server/app/";
const read = (file) => readFile(output + file, "utf8");
const html = await read("index.html");
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
assert.ok(canonical?.startsWith("https://"));
const { origin, href } = new URL(canonical);
assert.equal(href, origin + "/");
assert.ok(
  (await read("robots.txt.body")).includes(
    "Sitemap: " + origin + "/sitemap.xml",
  ),
);
assert.ok((await read("sitemap.xml.body")).includes("<loc>" + href + "</loc>"));
const graph = JSON.parse(
  html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1],
)["@graph"];
for (const type of ["Organization", "WebSite", "WebPage"]) {
  assert.equal(graph.find((item) => item["@type"] === type)?.url, href);
}
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
assert.ok(html.includes('property="og:url" content="' + canonical + '"'));
for (const tag of ["og:image", "twitter:image"]) {
  assert.ok(html.includes(tag + '" content="' + origin + "/opengraph-image"));
}
assert.match(html, /name="description" content="[^"]+Paris/);
assert.match(html, /rel="preload"[^>]+tower.webp/);
console.log(
  "Search metadata, schema, image preload and crawl URLs verified for",
  href,
);

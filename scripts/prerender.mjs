import { readFile, writeFile } from "node:fs/promises";
import { getStaticPaths, renderPage } from "../dist-ssr/prerender.js";

const template = await readFile("dist/index.html", "utf8");
const paths = getStaticPaths();
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const siteOrigin = "https://thehouseofjoshi.com";
const listedPaths = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

for (const pathname of paths) {
  const { body, metadata } = await renderPage(pathname);
  if (!listedPaths.has(pathname) || metadata.canonical !== new URL(pathname, siteOrigin).href) {
    throw new Error(`Check the sitemap and canonical URL for ${pathname}.`);
  }

  const head = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`,
    ...[
      ["name", "description", metadata.description],
      ["property", "og:url", metadata.canonical],
      ["property", "og:title", metadata.socialTitle],
      ["property", "og:description", metadata.socialDescription],
      ["property", "og:image", metadata.image],
      ["name", "twitter:title", metadata.socialTitle],
      ["name", "twitter:description", metadata.socialDescription],
      ["name", "twitter:image", metadata.image],
    ].map(([attribute, name, content]) => `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`),
  ].join("\n    ");

  const page = template
    .replace("<!-- page-metadata -->", () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="true">${body}</div>`)
    .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, json, close) => {
      const schema = JSON.parse(json);
      const webPage = schema["@graph"].find(item => item["@type"] === "WebPage");
      Object.assign(webPage, {
        "@id": `${metadata.canonical}#webpage`,
        url: metadata.canonical,
        name: metadata.title,
        description: metadata.description,
      });
      if (pathname !== "/") {
        schema["@graph"] = schema["@graph"].filter(item => item["@type"] !== "ItemList");
      }
      return open + JSON.stringify(schema).replaceAll("<", "\\u003c") + close;
    });

  const file = pathname === "/" ? "index" : pathname.slice(1);
  await writeFile(`dist/${file}.html`, page);
}

console.log(`Prerendered ${paths.length} pages with route-specific metadata.`);

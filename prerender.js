import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { render } from "./dist-ssr/entry-server.js";

const SITE = "https://elirandikur.vercel.app";
const NAME = "אלירן כהן";
const pages = {
  "/": null, // דף הבית שומר על התגיות מ-index.html
  "/treatments": ["טיפולים ברפואה סינית בבאר שבע", "דיקור סיני, צמחי מרפא, טווינא, כוסות רוח, מוקסה ותזונה סינית בבאר שבע."],
  "/about": ["אודות", "על אלירן כהן, רפואה סינית בבאר שבע."],
  "/contact": ["יצירת קשר ותיאום פגישה", "לתיאום פגישה עם אלירן כהן, רפואה סינית בבאר שבע."],
  "/privacy-policy": ["מדיניות פרטיות", "מדיניות הפרטיות של האתר."],
  "/terms": ["תנאי שימוש", "תנאי השימוש באתר."],
  "/accessibility": ["הצהרת נגישות", "הצהרת הנגישות של האתר."],
  "/cookies": ["מדיניות עוגיות", "מדיניות העוגיות של האתר."],
};

const template = await readFile("dist/index.html", "utf8");
const withBody = (html, url) =>
  html.replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`);
const set = (html, regex, value) => html.replace(regex, (_, start) => start + value);

for (const [url, meta] of Object.entries(pages)) {
  let html = withBody(template, url);
  if (meta) {
    const [title, desc] = meta;
    const full = `${title} | ${NAME}`;
    html = set(html, /(<title>)[^<]*/, full);
    html = set(html, /(name="description" content=")[^"]*/, desc);
    html = set(html, /(property="og:title" content=")[^"]*/, full);
    html = set(html, /(property="og:description" content=")[^"]*/, desc);
    html = set(html, /(property="og:url" content=")[^"]*/, SITE + url);
    html = set(html, /(rel="canonical" href=")[^"]*/, SITE + url);
  }
  const dir = url === "/" ? "dist" : "dist" + url;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, html);
}

const notFound = withBody(template, "/404")
  .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');
await writeFile("dist/404.html", notFound);

const urls = Object.keys(pages).map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await rm("dist-ssr", { recursive: true, force: true });
console.log("Prerendered", Object.keys(pages).length, "pages");

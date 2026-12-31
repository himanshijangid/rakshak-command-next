import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { services, servicePath } from "../src/lib/services.js";
import { articles, articlePath } from "../src/lib/articles.js";
import { pageMetadata, SITE_URL, businessSchema, jsonLd, breadcrumbSchema } from "../src/lib/seo.js";
const file = path => readFileSync(path,"utf8");
const staticPaths=["/","/about","/services","/guards","/contact","/gallery","/gallery/guards","/gallery/bouncers","/gallery/doorman","/careers/security-guard-jobs-jaipur","/privacy","/knowledge"];
const paths=[...staticPaths,...services.map(s=>servicePath(s.slug)),...articles.map(a=>articlePath(a.slug))];
assert.equal(paths.length,28);
assert.equal(new Set(paths).size,paths.length);
for(const route of staticPaths) {
  const base = "src/app" + (route === "/" ? "" : route);
  const page = existsSync(base+"/page.jsx") ? base+"/page.jsx" : base+"/page.js";
  assert.ok(existsSync(page),"Page exists: "+route);
  assert.ok(file(page).includes("pageMetadata("),"Metadata helper: "+route);
  assert.ok(file(page).includes('path: "'+route+'"') || file(page).includes('path:"'+route+'"'),"Path: "+route);
}
for(const s of services) {
  assert.ok(s.description && s.intro && s.duties.length>=3 && s.faq.length>=2);
  assert.equal(pageMetadata({title:s.heading,description:s.description,path:servicePath(s.slug)}).alternates.canonical,SITE_URL+servicePath(s.slug));
}
for(const a of articles) {
  assert.ok(a.sections.length>=4 && services.some(s=>s.slug===a.service));
  assert.equal(pageMetadata({title:a.title,description:a.description,path:articlePath(a.slug)}).openGraph.url,SITE_URL+articlePath(a.slug));
}
assert.ok(!existsSync("public/sitemap.xml") && !existsSync("public/robots.txt"));
assert.ok(file("src/app/sitemap.js").includes("services.map") && file("src/app/sitemap.js").includes("articles.map"));
assert.ok(file("src/app/robots.js").includes("sitemap.xml"));
assert.equal(businessSchema.url,SITE_URL+"/");
assert.equal(businessSchema.email,"rakshakcommand@gmail.com");
assert.equal(JSON.parse(jsonLd(businessSchema))["@id"],SITE_URL+"/#business");
assert.equal(breadcrumbSchema([{name:"Services",path:"/services"}]).itemListElement.length,2);
assert.ok(file("src/app/download/guard-app/route.js").includes('"X-Robots-Tag": "noindex"'));
assert.equal((file("src/app/layout.js").match(/<main\b/g)||[]).length,1);
assert.ok(!file("src/app/page.js").includes("<main>"));
assert.ok(file("src/components/Hero.jsx").includes("Professional Security Guard Services in Jaipur"));
assert.ok(!file("src/components/Hero.jsx").includes("No.1"));
console.log("PASS: 28 unique public URLs, metadata paths, service/article records, sitemap/robots structure, business JSON-LD, main landmark, APK noindex.");

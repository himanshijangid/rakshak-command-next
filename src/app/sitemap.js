import { absoluteUrl } from "@/lib/seo";
import { services, servicePath } from "@/lib/services";
import { articles, articlePath } from "@/lib/articles";
// Routes are generated from the actual service/article collections; don't invent lastmod dates.
export default function sitemap() {
  const publicPaths = [
    "/", "/about", "/services", "/guards", "/contact", "/gallery", "/gallery/guards", "/gallery/bouncers", "/gallery/doorman",
    "/careers/security-guard-jobs-jaipur", "/privacy", "/knowledge",
    ...services.map(s=>servicePath(s.slug)), ...articles.map(a=>articlePath(a.slug)),
  ];
  return publicPaths.map(path=>({url:absoluteUrl(path)}));
}

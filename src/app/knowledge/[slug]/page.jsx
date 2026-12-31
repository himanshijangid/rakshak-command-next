import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { articles, getArticle, articlePath } from "@/lib/articles";
import { getService, servicePath } from "@/lib/services";
import { pageMetadata, absoluteUrl, BUSINESS_ID, jsonLd, SITE_NAME } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() { return articles.map(({slug})=>({slug})); }
export async function generateMetadata({params}) {
  const {slug} = await params; const article = getArticle(slug);
  if (!article) return {title:"Article not found",robots:{index:false,follow:false}};
  return pageMetadata({title:article.title,description:article.description,path:articlePath(slug),type:"article"});
}
export default async function ArticlePage({params}) {
  const {slug} = await params; const a = getArticle(slug);
  if (!a) notFound();
  const schema={"@context":"https://schema.org","@type":"Article",headline:a.title,description:a.description,mainEntityOfPage:absoluteUrl(articlePath(slug)),author:{"@type":"Organization","@id":BUSINESS_ID,name:SITE_NAME},publisher:{"@id":BUSINESS_ID}};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}} />
    <Breadcrumbs items={[{name:"Knowledge Centre",path:"/knowledge"},{name:a.title,path:articlePath(slug)}]} />
    <article className="max-w-3xl mx-auto px-5 py-12 md:py-16">
      <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900">{a.title}</h1>
      <p className="mt-4 text-sm text-gray-600">By Rakshak Command Security Services</p>
      <p className="mt-6 text-lg text-gray-700 leading-relaxed">{a.intro}</p>
      {a.sections.map(([heading,body])=><section key={heading} className="mt-8"><h2 className="text-2xl font-bold text-gray-900">{heading}</h2><p className="mt-3 leading-relaxed text-gray-700">{body}</p></section>)}
      <aside className="mt-10 bg-gray-50 border-l-4 border-yellow-400 p-6"><h2 className="font-bold text-xl">Talk to our security team</h2><p className="mt-3">Explore <Link href={servicePath(a.service)} className="underline">{getService(a.service).name}</Link> or <Link href="/contact" className="underline">contact us</Link> to discuss a site-specific guarding proposal.</p></aside>
      <h2 className="mt-9 text-xl font-bold">Related guidance</h2><ul className="mt-3 space-y-2">{articles.filter(item=>item.slug!==slug).slice(0,3).map(item=><li key={item.slug}><Link href={articlePath(item.slug)} className="underline">{item.title}</Link></li>)}</ul>
    </article>
  </>;
}

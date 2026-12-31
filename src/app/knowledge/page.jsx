import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { articles, articlePath } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({title:"Security Knowledge Centre | Rakshak Command",description:"Practical security guides for Jaipur businesses, hotels, housing societies, warehouses and security teams.",path:"/knowledge"});
export default function KnowledgePage() {
  return <><Breadcrumbs items={[{name:"Knowledge Centre",path:"/knowledge"}]} /><section className="bg-[#1c1c1c] text-white py-12"><div className="max-w-6xl px-5 mx-auto"><h1 className="text-3xl md:text-5xl font-bold">Security knowledge centre</h1><p className="mt-4 text-gray-300 max-w-2xl">Practical articles for property managers, business owners and security teams in Jaipur.</p></div></section>
    <section className="max-w-6xl px-5 py-12 mx-auto grid md:grid-cols-2 gap-6">{articles.map(a=><article key={a.slug} className="bg-gray-50 border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold"><Link className="hover:underline" href={articlePath(a.slug)}>{a.title}</Link></h2>
      <p className="mt-3 text-gray-700">{a.description}</p><Link href={articlePath(a.slug)} className="mt-4 inline-block underline font-semibold">Read article</Link>
    </article>)}</section></>;
}

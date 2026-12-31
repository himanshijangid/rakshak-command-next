import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { services, getService, servicePath } from "@/lib/services";
import { pageMetadata, absoluteUrl, BUSINESS_ID, jsonLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return services.map(({slug}) => ({slug})); }
export async function generateMetadata({params}) {
  const {slug} = await params;
  const service = getService(slug);
  if (!service) return {title:"Service not found", robots:{index:false,follow:false}};
  return pageMetadata({title:service.heading,description:service.description,path:servicePath(slug),image:service.image});
}
export default async function ServicePage({params}) {
  const {slug} = await params;
  const service = getService(slug);
  if (!service) notFound();
  const schema = {"@context":"https://schema.org","@type":"Service",name:service.heading,description:service.description,url:absoluteUrl(servicePath(slug)),provider:{"@id":BUSINESS_ID},areaServed:{"@type":"City",name:"Jaipur"}};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}} />
    <Breadcrumbs items={[{name:"Services",path:"/services"},{name:service.name,path:servicePath(slug)}]} />
    <section className="bg-[#1c1c1c] text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center px-5 py-12 md:py-16">
        <div><p className="text-yellow-400 font-semibold uppercase text-sm tracking-wider">Rakshak Command Security Services</p>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">{service.heading}</h1>
          <p className="mt-5 text-gray-200 leading-relaxed">{service.intro}</p>
          <div className="flex flex-wrap gap-3 mt-6"><Link href="/contact" className="bg-yellow-400 text-black rounded-md px-5 py-3 font-semibold">Request a Quote</Link><a href="https://wa.me/918003001702" className="border border-white text-white rounded-md px-5 py-3 font-semibold hover:bg-white hover:text-gray-900">WhatsApp our team</a></div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-800">
          <Image src={service.image} alt={service.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" priority />
        </div>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-5 py-12 grid lg:grid-cols-[1fr_0.8fr] gap-8">
      <div><h2 className="text-2xl font-bold text-gray-900">Duties &amp; responsibilities</h2><ul className="mt-4 space-y-4">{service.duties.map((duty)=><li key={duty} className="border-l-4 border-yellow-400 pl-4 text-gray-700 leading-relaxed">{duty}</li>)}</ul>
      <h2 className="text-2xl font-bold text-gray-900 mt-9">Planning a deployment</h2><p className="text-gray-700 leading-relaxed mt-3">{service.planning}</p>
      </div>
      <aside className="bg-gray-50 border border-gray-200 rounded-xl p-6">
        <h2 className="text-xl font-bold">Our approach</h2>
        <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5"><li>Discuss site needs and duty instructions</li><li>Match personnel and supervision to requirements</li><li>Confirm shifts, reporting and escalation arrangements</li></ul>
        <Link href={service.gallery} className="mt-6 block font-semibold underline underline-offset-4">View our team gallery</Link>
        <a href="tel:+918003001702" className="mt-4 block font-bold text-gray-900">Call +91 8003001702</a>
        <p className="mt-3 text-sm text-gray-600">Jaipur and nearby areas. Availability and quote are confirmed after consultation.</p>
      </aside>
    </section>
    <section className="bg-gray-50"><div className="max-w-6xl mx-auto px-5 py-12">
      <h2 className="text-2xl font-bold">Frequently asked questions</h2><div className="mt-5 space-y-3">{service.faq.map(([q,a])=><details key={q} className="bg-white border border-gray-200 rounded-lg p-4"><summary className="font-semibold cursor-pointer">{q}</summary><p className="pt-3 text-gray-700">{a}</p></details>)}</div>
      <h2 className="text-xl font-bold mt-10">Explore other security services</h2><div className="flex flex-wrap gap-3 mt-4">{services.filter(s=>s.slug!==slug).map(s=><Link key={s.slug} href={servicePath(s.slug)} className="rounded-full border border-gray-300 px-4 py-2 text-sm underline hover:border-yellow-500">{s.name}</Link>)}</div>
    </div></section>
  </>;
}

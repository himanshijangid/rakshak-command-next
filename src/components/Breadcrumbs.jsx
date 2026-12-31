import Link from "next/link";
import { breadcrumbSchema, jsonLd } from "@/lib/seo";
export default function Breadcrumbs({ items }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd(breadcrumbSchema(items))}} />
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 py-3 text-sm text-gray-600">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="underline underline-offset-2 hover:text-black">Home</Link></li>
          {items.map((item, i) => (
            <li key={item.path} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {i === items.length - 1 ? <span aria-current="page" className="font-semibold text-gray-900">{item.name}</span> : <Link href={item.path} className="underline underline-offset-2 hover:text-black">{item.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

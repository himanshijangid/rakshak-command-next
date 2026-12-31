import Link from "next/link";
import { MAP_URL } from "@/lib/seo";
export default function LocalSecurity() {
  return <section className="bg-gray-50 py-12">
    <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-8">
      <div><h2 className="text-2xl md:text-3xl font-bold text-gray-900">Jaipur-based security services</h2><p className="mt-4 text-gray-700 leading-relaxed">Our team is based in Jhotwara, Jaipur. We welcome inquiries for residential societies, businesses, hotels, events and industrial premises across Jaipur and nearby areas. Coverage and staffing are confirmed according to your location and requirements.</p>
        <p className="mt-4 text-gray-700">Planning security for a property in Vaishali Nagar, Civil Lines, C-Scheme, Durgapura, VKI or 22 Godam? Tell us your location and access requirements so our team can discuss availability.</p>
        <Link href="/contact" className="mt-5 inline-block underline font-semibold">Discuss security for your location</Link>
      </div>
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900">Contact our Jaipur office</h2>
        <address className="not-italic mt-3 text-gray-700">Plot No. 1, 2, Narayan Dham 3rd, Rani Colony, Niwaru Road, Jhotwara, Jaipur, Rajasthan 302012</address>
        <p className="mt-4"><a href="tel:+918003001702" className="font-semibold underline">+91 8003001702</a></p>
        <p className="mt-2 break-words"><a href="mailto:rakshakcommand@gmail.com" className="underline">rakshakcommand@gmail.com</a></p>
        <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block px-5 py-3 rounded bg-yellow-400 font-semibold text-black">Get directions</a>
      </div>
    </div>
  </section>;
}

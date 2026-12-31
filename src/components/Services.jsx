import Link from "next/link";
import { services, servicePath } from "@/lib/services";

export default function Services({ pageHeading = false }) {
  const Heading = pageHeading ? "h1" : "h2";
  const ServiceHeading = pageHeading ? "h2" : "h3";
  return (
    <>
      <section className="bg-[rgb(28,28,28)] text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="border-l-4 border-yellow-400 pl-6">
            <Heading className="text-3xl md:text-4xl font-extrabold tracking-wide">Security Guard Services in Jaipur</Heading>
            <p className="mt-4 max-w-3xl text-gray-300 leading-relaxed">Rakshak Command Security Services provides trained security personnel for residential, commercial, industrial, hospitality, event and VIP security requirements. Discuss a deployment tailored to your premises.</p>
          </div>
        </div>
      </section>
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <article key={service.slug} className="bg-gray-50 border-l-4 border-yellow-400 rounded-xl p-6 shadow-sm hover:shadow-lg transition">
              <ServiceHeading className="text-xl font-bold text-gray-900"><Link href={servicePath(service.slug)} className="hover:underline">{service.name}</Link></ServiceHeading>
              <p className="mt-3 text-gray-700 leading-relaxed text-sm">{service.description}</p>
              <Link href={servicePath(service.slug)} className="mt-4 inline-block text-gray-900 font-semibold underline underline-offset-4">Explore {service.name.toLowerCase()}</Link>
            </article>
          ))}
          <article className="rounded-xl bg-[rgb(28,28,28)] text-white p-6">
            <ServiceHeading className="text-xl font-bold text-yellow-400">Why Choose Rakshak Command?</ServiceHeading>
            <ul className="mt-4 list-disc pl-5 text-gray-200 space-y-2 text-sm">
              <li>Professionally trained and verified personnel</li><li>Ex-servicemen-led management</li><li>24×7 security operations</li><li>Jaipur-based team and site-specific duty instructions</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="bg-[rgb(28,28,28)] py-12 text-white text-center">
        <div className="max-w-6xl mx-auto px-4">
          <ServiceHeading className="text-2xl md:text-3xl font-extrabold">Need Professional Security Guards in Jaipur?</ServiceHeading>
          <p className="mt-3 text-gray-300">Contact our team to discuss your security staffing requirements.</p>
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <Link href="/contact" className="px-7 py-3 bg-yellow-400 text-black font-semibold rounded-md hover:bg-yellow-500">Get Free Consultation</Link>
            <a href="tel:+918003001702" className="px-7 py-3 border border-yellow-400 font-semibold rounded-md hover:bg-yellow-400 hover:text-black">Call Now</a>
          </div>
        </div>
      </section>
    </>
  );
}

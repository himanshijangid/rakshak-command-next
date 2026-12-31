import Link from "next/link";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Guards from "@/components/Guards";
import Contact from "@/components/Contact";
import ClientSection from "@/components/ClientSection";
import GalleryFolders from "@/components/GalleryFolders";
import LocalSecurity from "@/components/LocalSecurity";
import DigitalOperations from "@/components/DigitalOperations";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Security Guard Services in Jaipur | Rakshak Command",
  description: "Hire trained and verified security guards in Jaipur. Ex-servicemen-led residential, commercial, industrial, hotel and event security services. Call 8003001702.",
  path: "/",
});
export default function Home() {
  return <>
    <Hero />
    <About />
    <Services />
    <DigitalOperations />
    <Guards />
    <LocalSecurity />
    <GalleryFolders />
    <ClientSection />
    <section className="bg-white py-10 px-5"><div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
      <div className="border border-gray-200 p-6 rounded-xl"><h2 className="text-xl font-bold">Security knowledge centre</h2><p className="mt-2 text-gray-700">Practical guidance for choosing and managing professional security services.</p><Link href="/knowledge" className="inline-block mt-4 underline font-semibold">Read our security guides</Link></div>
      <div className="border border-gray-200 p-6 rounded-xl"><h2 className="text-xl font-bold">Join the RCSS security team</h2><p className="mt-2 text-gray-700">Interested in security guard work in Jaipur? Learn how to contact our recruitment team.</p><Link href="/careers/security-guard-jobs-jaipur" className="inline-block mt-4 underline font-semibold">Careers &amp; recruitment</Link></div>
    </div></section>
    <Contact />
  </>;
}

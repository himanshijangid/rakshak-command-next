import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import GalleryViewer from "@/components/GalleryViewer";

export const metadata = pageMetadata({ title: "Professional Bouncers Gallery \u2013 Jaipur", description: "Explore photographs of professional bouncers and event security teams from Rakshak Command in Jaipur.", path: "/gallery/bouncers", image: "/images/gallery/bouncers/b1.jpg" });

const images = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/gallery/bouncers/b${i + 1}.jpg`,
  alt: "Rakshak Command professional bouncer managing event security",
}));

export default function BouncersGallery() {
  return (
    <><Breadcrumbs items={[{name:"Gallery",path:"/gallery"},{name:"Bouncers",path:"/gallery/bouncers"}]} /><section className="py-20 bg-[#eef3f9]">
      <div className="max-w-6xl mx-auto px-4">

        {/* ===== Heading ===== */}
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-[rgb(28,28,28)]">
            Professional Bouncers
          </h1>

          <div className="mx-auto mt-3 h-[3px] w-20 bg-yellow-400 rounded-full" />

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Our experienced bouncers delivering crowd control, event safety and disciplined protection.
          </p>
        </div>

        <GalleryViewer images={images} />
        <div className="text-center mt-10"><Link href="/services/bouncers-jaipur" className="inline-block bg-yellow-400 text-black font-semibold rounded px-6 py-3 hover:bg-yellow-500">Explore related services</Link> <Link href="/contact" className="inline-block underline font-semibold ml-4">Request a quote</Link></div>
      </div>
    </section></>
  );
}

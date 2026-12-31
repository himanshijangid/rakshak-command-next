import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import GalleryViewer from "@/components/GalleryViewer";

export const metadata = pageMetadata({ title: "Security Guards on Duty \u2013 Jaipur", description: "View Rakshak Command security guard photographs and explore trained guard deployment for homes, offices and industrial premises in Jaipur.", path: "/gallery/guards", image: "/images/gallery/guards/g1.jpg" });

const images = Array.from({ length: 15 }, (_, i) => ({
  src: `/images/gallery/guards/g${i + 1}.jpg`,
  alt: "Rakshak Command professional security guard on duty",
}));

export default function GuardsGallery() {
  return (
    <><Breadcrumbs items={[{name:"Gallery",path:"/gallery"},{name:"Security Guards",path:"/gallery/guards"}]} /><section className="py-20 bg-[#eef3f9]">
      <div className="max-w-6xl mx-auto px-4">

        {/* ===== Heading ===== */}
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-[rgb(28,28,28)]">
            Security Guards in Action
          </h1>

          <div className="mx-auto mt-3 h-[3px] w-20 bg-yellow-400 rounded-full" />

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Our trained security guards ensuring safety, discipline and professional protection across all locations.
          </p>
        </div>

        <GalleryViewer images={images} />
        <div className="text-center mt-10"><Link href="/guards" className="inline-block bg-yellow-400 text-black font-semibold rounded px-6 py-3 hover:bg-yellow-500">Explore related services</Link> <Link href="/contact" className="inline-block underline font-semibold ml-4">Request a quote</Link></div>
      </div>
    </section></>
  );
}

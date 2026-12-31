import GalleryFolders from "@/components/GalleryFolders";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({ title: "Security Team & Operations Gallery, Jaipur", description: "Explore Rakshak Command security guard, bouncer and doorman photographs, and learn about our security services in Jaipur.", path: "/gallery" });
export default function Page() {
  return <><Breadcrumbs items={[{name: "Gallery", path: "/gallery"}]} /><GalleryFolders pageHeading /> </>;
}

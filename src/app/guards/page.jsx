import Guards from "@/components/Guards";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({ title: "Hire Trained Security Guards in Jaipur", description: "Discover our trained residential, commercial and event security teams in Jaipur. Contact Rakshak Command to discuss guard deployment.", path: "/guards" });
export default function Page() {
  return <><Breadcrumbs items={[{name: "Guards", path: "/guards"}]} /><Guards pageHeading /> </>;
}

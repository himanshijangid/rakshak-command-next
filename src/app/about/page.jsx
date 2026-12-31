import About from "@/components/About";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({ title: "About Rakshak Command Security Services, Jaipur", description: "Meet our ex-servicemen-led security company in Jaipur and learn about guard verification, training, discipline and supervision.", path: "/about" });
export default function Page() {
  return <><Breadcrumbs items={[{name: "About", path: "/about"}]} /><About pageHeading /> </>;
}

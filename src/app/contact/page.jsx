import LocalSecurity from "@/components/LocalSecurity";
import Contact from "@/components/Contact";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({ title: "Contact Rakshak Command Security Services, Jaipur", description: "Request a security service quote in Jaipur. Call 8003001702, WhatsApp or send an inquiry to Rakshak Command Security Services.", path: "/contact" });
export default function Page() {
  return <><Breadcrumbs items={[{name: "Contact", path: "/contact"}]} /><Contact pageHeading /><LocalSecurity /> </>;
}

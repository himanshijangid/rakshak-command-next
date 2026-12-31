import Services from "@/components/Services";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({ title: "Security Services in Jaipur | Rakshak Command", description: "Explore residential, corporate, hotel, factory, event, VIP and doorman security services in Jaipur. Request a tailored guarding proposal.", path: "/services" });
export default function Page() {
  return <><Breadcrumbs items={[{name: "Services", path: "/services"}]} /><Services pageHeading /> </>;
}

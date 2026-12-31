import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({title:"Website Privacy Notice | Rakshak Command",description:"Learn how the RCSS public website uses inquiry information, optional analytics and external contact services.",path:"/privacy"});
export default function PrivacyPage() {
  return <>
    <Breadcrumbs items={[{name:"Privacy Notice",path:"/privacy"}]} />
    <article className="max-w-3xl px-5 mx-auto py-12 text-gray-800 leading-relaxed">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Website privacy notice</h1>
      <p className="mt-5">This notice describes the Rakshak Command Security Services public website. It does not cover the separate internal employee operations system or guard employment records.</p>
      <h2 className="text-xl font-bold mt-8">Website inquiries</h2><p className="mt-3">When you submit an inquiry, the website sends the name, phone, email and message you provide, along with the selected service where applicable, through EmailJS to the RCSS team to respond and discuss your requirements. Please do not provide sensitive employment documents, account credentials, bank records or government identity numbers in the public inquiry form.</p>
      <h2 className="text-xl font-bold mt-8">Optional analytics and preferences</h2><p className="mt-3">Where Google Analytics has been configured, optional analytics runs only after you allow it. It may collect page visits and events such as call, WhatsApp, download and successful inquiry clicks. The website does not intentionally send inquiry form values to analytics. You can decline or change preferences through Cookie settings in the footer.</p>
      <h2 className="text-xl font-bold mt-8">External services and hosting</h2><p className="mt-3">The website uses hosting and delivery services to operate. Calling, messaging, viewing maps or visiting social profiles may take you to your phone app or a third-party service with its own privacy practices.</p>
      <h2 className="text-xl font-bold mt-8">Contact us about your information</h2><p className="mt-3">For questions or requests concerning inquiry information, contact us at <a className="underline" href="mailto:rakshakcommand@gmail.com">rakshakcommand@gmail.com</a> or +91 8003001702.</p>
    </article>
  </>;
}

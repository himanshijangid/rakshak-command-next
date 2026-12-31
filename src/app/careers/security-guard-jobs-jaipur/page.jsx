import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({ title:"Security Guard Jobs in Jaipur | Rakshak Command",description:"Interested in working as a security guard in Jaipur? Contact RCSS recruitment to discuss vacancies, training, document verification and duty requirements.",path:"/careers/security-guard-jobs-jaipur"});
export default function CareersPage() {
  return <>
    <Breadcrumbs items={[{name:"Careers",path:"/careers/security-guard-jobs-jaipur"}]} />
    <section className="bg-[#1c1c1c] text-white py-14"><div className="max-w-5xl mx-auto px-5"><h1 className="text-3xl md:text-5xl font-extrabold">Security guard careers in Jaipur</h1><p className="mt-5 max-w-3xl text-gray-200">Interested in joining Rakshak Command Security Services? Contact the recruitment team to confirm current vacancies, duty locations, qualifications and appointment terms.</p><a href="tel:+918003001702" className="mt-6 inline-block rounded-md bg-yellow-400 text-black font-bold px-6 py-3">Call recruitment: 8003001702</a></div></section>
    <section className="max-w-5xl mx-auto px-5 py-12">
      <h2 className="text-2xl font-bold">How to apply</h2>
      <ol className="list-decimal pl-6 mt-4 space-y-4 text-gray-700">
        <li>Contact the team to ask about current openings and site requirements.</li>
        <li>Discuss your experience, duty availability and the selection process.</li>
        <li>Bring documents only as requested by authorized recruitment staff. Do not send Aadhaar, bank documents, photographs or passwords through the public website inquiry form.</li>
        <li>Complete verification, training and onboarding as instructed after selection.</li>
      </ol>
      <h2 className="text-2xl font-bold mt-10">Already registered with RCSS?</h2>
      <p className="mt-3 text-gray-700">Existing authorized guards can download the Android Guard App from the <Link href="/" className="underline font-semibold">homepage</Link>. Contact your supervisor for login assistance.</p>
      <p className="mt-4 text-sm text-gray-600">Vacancies, pay, shifts and appointment terms are confirmed by the recruitment team. This page does not promise employment.</p>
    </section>
  </>;
}

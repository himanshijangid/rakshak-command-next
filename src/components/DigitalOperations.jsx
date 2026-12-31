import { Camera, MapPin, ShieldCheck, ClipboardList } from "lucide-react";
const features = [
  {Icon: MapPin, title: "GPS attendance", desc: "Location-supported duty attendance."},
  {Icon: Camera, title: "Photo verification", desc: "Attendance records can include a photo."},
  {Icon: ShieldCheck, title: "Operational monitoring", desc: "Authorized administration of duty records."},
  {Icon: ClipboardList, title: "Digital incident reports", desc: "Structured reporting for operational follow-up."},
];
export default function DigitalOperations() {
  return <section className="bg-[#1c1c1c] text-white py-12"><div className="max-w-6xl mx-auto px-5">
    <h2 className="text-2xl md:text-3xl font-bold">Technology-enabled security management</h2>
    <p className="mt-3 text-gray-300 max-w-3xl">The RCSS Guard App supports our digital operational workflow. Ask our team about the features available for your deployment. Employee records remain restricted to authorized users.</p>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">{features.map(({Icon,title,desc})=><div key={title} className="rounded-lg border border-gray-600 p-5"><Icon className="text-yellow-400 h-7 w-7" aria-hidden="true"/><h3 className="font-semibold text-lg mt-3">{title}</h3><p className="text-sm text-gray-300 mt-2">{desc}</p></div>)}</div>
  </div></section>;
}

"use client";
export default function CookieSettings() {
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return null;
  return <button type="button" className="text-gray-300 hover:text-yellow-400 underline" onClick={()=>window.dispatchEvent(new Event("rcss-cookie-settings"))}>Cookie settings</button>;
}

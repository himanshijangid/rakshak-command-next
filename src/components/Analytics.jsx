"use client";
// Analytics runs only on the production domain, with explicit opt-in.
// Never send names, phone numbers, emails, messages, guard records or form values.
import { useEffect, useState, useRef } from "react";
import Script from "next/script";
import Link from "next/link";
import { usePathname } from "next/navigation";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const validId = typeof id === "string" && /^G-[A-Z0-9]+$/.test(id);
const key = "rcss-analytics-consent";
export default function Analytics() {
  const [consent, setConsent] = useState(null);
  const [live, setLive] = useState(false);
  const pathname = usePathname();
  const lastPath = useRef(null);

  useEffect(() => {
    if (!validId || !["rakshakcommand.in", "www.rakshakcommand.in"].includes(window.location.hostname)) return;
    setLive(true);
    setConsent(localStorage.getItem(key) || "ask");
    const reopen = () => setConsent("ask");
    window.addEventListener("rcss-cookie-settings", reopen);
    return () => window.removeEventListener("rcss-cookie-settings", reopen);
  }, []);

  useEffect(() => {
    if (!live || consent !== "yes") return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window["ga-disable-" + id] = false;
    if (!window.rcssAnalyticsConfigured) {
      window.gtag("consent", "default", {ad_storage:"denied", ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});
      window.gtag("js", new Date());
      window.gtag("config", id, {send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname});
      window.rcssAnalyticsConfigured = true;
    }
    window.gtag("consent", "update", {analytics_storage:"granted"});

    const trackClick = (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const event = href.startsWith("tel:") ? "call_click" : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? "whatsapp_click" : href === "/download/guard-app" ? "guard_app_download_click" : null;
      if (event) window.gtag("event", event, { page_path: window.location.pathname });
    };
    const trackLead = (e) => {
      if (["contact", "hero"].includes(e.detail)) window.gtag("event", "generate_lead", { form_type: e.detail, page_path: window.location.pathname });
    };
    document.addEventListener("click", trackClick, true);
    window.addEventListener("rcss-lead-success", trackLead);
    return () => { document.removeEventListener("click", trackClick, true); window.removeEventListener("rcss-lead-success", trackLead); };
  }, [live, consent]);

  useEffect(() => {
    if (live && consent === "yes" && window.rcssAnalyticsConfigured && lastPath.current !== pathname) {
      lastPath.current = pathname;
      window.gtag("event", "page_view", { page_path: pathname, page_location: location.origin + pathname });
    }
    if (consent !== "yes") lastPath.current = null;
  }, [pathname, live, consent]);

  function choose(value) {
    localStorage.setItem(key, value);
    if (window.gtag) window.gtag("consent", "update", { analytics_storage: value === "yes" ? "granted" : "denied" });
    window["ga-disable-" + id] = value !== "yes";
    setConsent(value);
  }

  if (!live) return null;
  return <>
    {consent === "yes" && <Script src={"https://www.googletagmanager.com/gtag/js?id="+id} strategy="afterInteractive" />}
    {consent === "ask" && <aside aria-label="Analytics preferences" className="fixed bottom-4 left-4 right-4 max-w-lg z-[90] rounded-xl border border-gray-300 bg-white p-4 shadow-xl text-sm text-gray-900">
      <p>Allow optional analytics to help us improve our website? No inquiry details are sent to analytics. Read our <Link href="/privacy" className="underline">privacy notice</Link>.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={()=>choose("yes")} className="bg-yellow-400 rounded px-4 py-2 font-semibold">Allow analytics</button>
        <button onClick={()=>choose("no")} className="border border-gray-400 rounded px-4 py-2 font-semibold">Decline</button>
      </div>
    </aside>}
  </>;
}

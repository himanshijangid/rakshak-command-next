export const SITE_URL = "https://rakshakcommand.in";
export const SITE_NAME = "Rakshak Command Security Services";
export const PHONE = "+918003001702";
export const EMAIL = "rakshakcommand@gmail.com";
export const MAP_URL = "https://www.google.com/maps/place/Rakshak+Command+Security+Services/data=!4m2!3m1!1s0x396db3ecd1bf5973:0xbe1ac6a13a809fdc";
export const BUSINESS_ID = SITE_URL + "/#business";
export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).href;
const socialImage = { url: "/images/og-image.jpg", width: 1200, height: 630, alt: SITE_NAME };

export function pageMetadata({ title, description, path, image, type = "website" }) {
  const fullTitle = title.includes("Rakshak Command") ? title : title + " | RCSS";
  const images = image ? [{ url: image, alt: title }] : [socialImage];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title: fullTitle, description, url: absoluteUrl(path), siteName: SITE_NAME, type, locale: "en_IN", images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: images.map((item) => item.url) },
  };
}

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Organization"],
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  url: SITE_URL + "/",
  logo: absoluteUrl("/images/logo.png"),
  image: absoluteUrl("/images/og-image.jpg"),
  telephone: PHONE,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 1, 2 Narayan Dham 3rd, Rani Colony, Niwaru Road, Jhotwara",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302012",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Jaipur" },
  hasMap: MAP_URL,
  sameAs: [
    "https://www.facebook.com/profile.php?id=61576295347312",
    "https://www.instagram.com/rakshakcommand/",
    "https://www.youtube.com/@RakshakCommandSecurityServices",
    "https://www.linkedin.com/company/rakshak-command-security-services/",
    "https://www.threads.com/@rakshakcommand",
  ],
};

export function breadcrumbSchema(items) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{name:"Home",path:"/"}, ...items].map((item,index) => ({
    "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path)
  })) };
}
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

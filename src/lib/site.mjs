// Profitway's facts in one place. Every page, the footer and the disclaimers read from here, so a
// registration number is changed once. A value left null is simply not shown (no placeholders on the
// live site); docs/OPEN_ITEMS.md lists what we still need from Profitway.
export const SITE = {
  brand: "Profitway",
  legalName: "Profitway Investment Health & Wealth Advisory Pvt. Ltd.",
  cin: "U70200MP2026PTC084136",
  founded: "2026-05-14",
  phone: "+917693910519",
  phoneDisplay: "+91 76939 10519",
  whatsapp: "917693910519",
  email: "profitwayinvestments@gmail.com",
  city: "Indore, Madhya Pradesh",
  // The office as on the ISO certificates (client's documents, 1 Dec 2026).
  office: "Cabin B5, Plot 27, 5th Floor, Gravity Mall, Mechanic Nagar, Scheme No. 54, Vijay Nagar, Indore, Madhya Pradesh 452010",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gravity+Mall+Indore",
  // Registrations. Shown wherever the product line appears (footer, services, documents).
  arn: "ARN-370848",
  euin: "E710728", // from the AMFI ARN card; every MF transaction carries it
  arnValidTill: "2029-09-17", // ARN valid 25 Sep 2026 - 17 Sep 2029
  irdai: null, // e.g. "POSP / agent of <insurer>, licence no. ..." (IRDAI capacity for insurance)
  rera: null, // MP RERA agent registration no., e.g. "AG-MP-..."
  directors: [
    { key: "biikash", name: "Biikash Aagrawal", photo: "biikash", arn: "ARN-370848" },
    { key: "puja", name: "Puja Agrawal", photo: "puja" },
  ],
  social: [
    { key: "whatsapp", label: "WhatsApp", url: "https://wa.me/917693910519" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/reel/DcjJUEDsiU5/" },
    { key: "facebook", label: "Facebook", url: "https://www.facebook.com/share/14zu94t3gKy/" },
    { key: "youtube", label: "YouTube", url: "https://youtube.com/@profitway" },
    { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/biikash-aagrawal-429b3a423" },
    { key: "x", label: "X", url: "https://x.com/profitway_in" },
  ],
  // Office hours (client, 27 Nov 2026). Days 1-5 = Mon-Fri, 0 and 6 = Sun and Sat.
  hours: [
    { days: [1, 2, 3, 4, 5], open: "10:00", close: "19:00" },
    { days: [0, 6], open: "11:00", close: "17:00" },
  ],
};

export const LANGS = ["en", "hi"];
export const DEFAULT_LANG = "en";

export const isLang = (value) => LANGS.includes(value);

/** The same page in the other language: /en/about -> /hi/about. */
export function switchPath(pathname, to) {
  const parts = String(pathname || "/").split("/");
  if (isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/").replace(/\/$/, "") || `/${to}`;
}

export const waLink = (text) => `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

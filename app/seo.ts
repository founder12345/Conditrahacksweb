const canonical = new URL(
  process.env.SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "https://conditrahacksweb.vercel.app"),
);
if (
  canonical.protocol !== "https:" ||
  canonical.username ||
  canonical.password ||
  canonical.pathname !== "/" ||
  canonical.search ||
  canonical.hash
) {
  throw new Error(
    "SITE_URL must be an HTTPS origin without a path, credentials or query",
  );
}
export const origin = canonical.origin;
export const home = origin + "/";
export const title = "Conditra Hacks | High School Hackathons in Paris";
export const description =
  "Meet high school students across Paris and Île-de-France. Find teammates for hackathons, build AI and design projects, and explore entrepreneurship together.";
const name = "Conditra Hacks";
const publisher = { "@id": home + "#organization" };
const website = { "@id": home + "#website" };
const profile = process.env.LINKEDIN_URL;
export const linkedin =
  profile && /^https:\/\/(www\.)?linkedin\.com\//.test(profile)
    ? profile
    : undefined;
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      ...publisher,
      name,
      url: home,
      logo: origin + "/mark.svg",
      description,
      areaServed: [
        { "@type": "City", name: "Paris, France" },
        { "@type": "AdministrativeArea", name: "Île-de-France" },
      ],
      sameAs: linkedin ? [linkedin] : undefined,
    },
    {
      "@type": "WebSite",
      ...website,
      name,
      url: home,
      publisher,
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": home + "#webpage",
      name: title,
      description,
      url: home,
      isPartOf: website,
      about: publisher,
      inLanguage: "en",
    },
  ],
};

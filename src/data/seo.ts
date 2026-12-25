import { portfolio, WEBSITE_URL } from "./portfolio";

const { profile } = portfolio;

export const siteTitle = `${profile.name}: Electrical Engineering, IoT & AI Portfolio`;
export const siteDescription = `${profile.name}, Electrical Engineering student at Universitas Gadjah Mada (UGM). Review real-time IoT telemetry, computer vision, avionics GCS, and full-stack web projects.`;

export const profileStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${WEBSITE_URL}#profile`,
  url: WEBSITE_URL,
  name: siteTitle,
  description: siteDescription,
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    "@id": `${WEBSITE_URL}#person`,
    name: profile.name,
    alternateName: profile.handle,
    url: WEBSITE_URL,
    image: new URL(profile.image, WEBSITE_URL).href,
    description: profile.introduction,
    sameAs: profile.socials
      .filter((social) => social.label !== "Website")
      .map((social) => social.url),
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: portfolio.education[0].organization,
    },
    knowsAbout: portfolio.about.focus,
  },
};

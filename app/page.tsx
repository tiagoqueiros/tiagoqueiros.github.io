import Hero from "@/components/hero";
import Wave from "@/components/wave";
import { content } from "@/config/content";
import { siteConfig } from "@/config/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: content.profile.name,
  url: siteConfig.url,
  image: `${siteConfig.url}${content.profile.image.url}`,
  jobTitle: content.profile.role,
  description: content.profile.bio,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Porto",
    addressCountry: "PT",
  },
  sameAs: Object.values(content.hero.links).map((link) => link.url),
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-linear-to-br from-[#1e40af] via-[#193783] to-[#152f6e] flex items-center justify-center p-4 overflow-hidden">
      <div className="relative z-10 w-full max-w-3xl">
        <Hero profile={content.profile} hero={content.hero} />
      </div>
      <Wave />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own config
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}

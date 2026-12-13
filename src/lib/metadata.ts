import type { Metadata } from "next";
import { FAQ_ITEMS, SITE_META } from "@/data/landing-content";

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://saimeditation.org";
}

export function buildLandingMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const title = "SAI Meditation — One Desire. 108 Days. A Personalized Technology for Fulfilment.";
  const description = SITE_META.heroSubheadline;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [...SITE_META.seoKeywords],
    alternates: {
      canonical: "/"
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1
      }
    },
    openGraph: {
      type: "website",
      url: siteUrl,
      siteName: SITE_META.brand,
      title,
      description,
      images: [
        {
          url: "/images/hero-cosmic.webp",
          width: 1408,
          height: 768,
          alt: "SAI Meditation — Sacred Resonance Mandala uniting India, China, and Japan"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-cosmic.webp"]
    }
  };
}

export function buildStructuredData() {
  const siteUrl = getSiteUrl();

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_META.brand,
      alternateName: SITE_META.systemName,
      url: siteUrl,
      description: SITE_META.heroSubheadline
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    }
  ];
}

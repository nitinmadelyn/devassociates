import { business, faqs, reviews } from "@/lib/data";

const SITE_URL = "https://devassociatesinteriorandarchitecture.com";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#business`,
  name: business.name,
  alternateName: "Dev Associates Interior & Architecture",
  description:
    "Premium interior design, architecture and civil execution studio serving Ahmedabad and nearby Gujarat.",
  image: `${SITE_URL}/opengraph-image.png`,
  logo: `${SITE_URL}/images/logo.png`,
  url: SITE_URL,
  telephone: "+919925230137",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "SF/11, Devpriya Complex, Motera Stadium Rd, Motera",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380005",
    addressCountry: "IN",
  },
  areaServed: business.serviceAreas.map((area) => ({
    "@type": "City",
    name: area,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating.toString(),
    reviewCount: business.reviewCount.toString(),
    bestRating: "5",
  },
  review: reviews.slice(0, 5).map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewBody: r.text,
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
  })),
  sameAs: [business.instagramHref],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

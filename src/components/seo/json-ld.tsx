import { siteConfig } from "@/data/site";

export function OrganizationJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/assets/img/logo.png`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Loanda Towers, Rua Gamal Abdel Nasser, Ingombota",
      addressLocality: "Luanda",
      addressCountry: "AO",
    },
  };

  return <script dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} type="application/ld+json" />;
}

export function FaqJsonLd({
  items,
}: {
  items: Array<{
    question: string;
    answer: string;
  }>;
}) {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <script dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} type="application/ld+json" />;
}

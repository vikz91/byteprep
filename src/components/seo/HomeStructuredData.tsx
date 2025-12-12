export function HomeStructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://byteprep.dev";

  // Website structured data
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "bytePrep",
    description:
      "Learn Data Structures & Algorithms in byte-sized screens. Master DSA patterns, algorithms, and coding interview questions.",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  // Organization structured data
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "bytePrep",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description:
      "Learn Data Structures & Algorithms in byte-sized screens. Master DSA patterns, algorithms, and coding interview questions.",
    founder: {
      "@type": "Person",
      name: "Abhishek Deb",
      email: "vikz91.deb@gmail.com",
    },
    sameAs: [
      // Add social media links when available
      // "https://twitter.com/byteprep",
      // "https://github.com/byteprep",
    ],
  };

  // EducationalOrganization structured data
  const educationalSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "bytePrep",
    description:
      "Learn Data Structures & Algorithms in byte-sized screens. Master DSA patterns, algorithms, and coding interview questions.",
    url: siteUrl,
    educationalCredentialAwarded: "Knowledge",
    teaches: [
      "Data Structures",
      "Algorithms",
      "Coding Interview Preparation",
      "Problem Solving",
      "JavaScript",
      "TypeScript",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(educationalSchema),
        }}
      />
    </>
  );
}


import { ContentItem } from "@/types/content";

interface StructuredDataProps {
  content: ContentItem;
  previous?: { canonicalLink: string; title: string } | null;
  next?: { canonicalLink: string; title: string } | null;
}

export function StructuredData({ content }: StructuredDataProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://byteprep.dev";
  const url = `${siteUrl}${content.canonicalLink}`;

  // Article structured data
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.topicName,
    description: content.tabs.concept.summary || content.tabs.concept.intuition,
    image: `${siteUrl}/og-image.png`,
    author: {
      "@type": "Person",
      name: "Abhishek Deb",
      email: "vikz91.deb@gmail.com",
    },
    publisher: {
      "@type": "Organization",
      name: "bytePrep",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    datePublished: new Date().toISOString(),
    dateModified: new Date().toISOString(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    keywords: content.tags.join(", "),
    articleSection: content.sectionName,
    difficulty: content.difficulty,
    educationalLevel: content.level,
  };

  // Breadcrumb structured data
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: content.difficulty,
        item: `${siteUrl}/${content.difficulty.toLowerCase()}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.sectionName,
        item: `${siteUrl}/${content.difficulty.toLowerCase()}/${content.sectionName
          .toLowerCase()
          .replace(/\s+/g, "-")}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: content.topicName,
        item: url,
      },
    ],
  };

  // Course/Tutorial structured data
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: content.topicName,
    description: content.tabs.concept.summary || content.tabs.concept.intuition,
    provider: {
      "@type": "Organization",
      name: "bytePrep",
      url: siteUrl,
    },
    courseCode: content.pattern,
    educationalLevel: content.difficulty,
    teaches: content.tabs.concept.coreConcepts,
    keywords: content.tags.join(", "),
  };

  // HowTo structured data for the pattern steps
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to solve ${content.topicName}`,
    description: content.tabs.concept.summary,
    step: content.tabs.pattern.patternSteps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
    totalTime: "PT5M", // Estimated 5 minutes
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
    </>
  );
}

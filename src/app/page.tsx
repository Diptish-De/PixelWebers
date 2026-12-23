import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { Services } from "@/components/sections/services";
import { Studio } from "@/components/sections/studio";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <PageTransition />
      <div>
        <Hero />
        <SelectedWork />
        <Services />
        <Studio />
        <Faq />
        <Contact />
        <FaqJsonLd />
      </div>
    </>
  );
}

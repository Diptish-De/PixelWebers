import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Expectations } from "@/components/sections/expectations";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { Philosophy } from "@/components/sections/philosophy";
import { Process } from "@/components/sections/process";
import { SelectedWork } from "@/components/sections/selected-work";
import { Services } from "@/components/sections/services";
import { Why } from "@/components/sections/why";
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
        <Manifesto />
        <SelectedWork />
        <Services />
        <Philosophy />
        <Process />
        <Why />
        <About />
        <Expectations />
        <Faq />
        <Contact />
        <FaqJsonLd />
      </div>
    </>
  );
}

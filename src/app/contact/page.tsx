import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EnquirySection } from "@/components/EnquirySection";
import { FaqSection } from "@/components/Sections";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Speak to a Credad Capital advisor by phone, WhatsApp or email about home loans, loans against property and balance transfers.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <PageHero photo={photos.seaLink} eyebrow="Contact" title="Let’s discuss your financing requirements"
        intro="Call, WhatsApp or email us, or send your details using the form below."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
      <EnquirySection title="We’re here to help" />
      <FaqSection />
    </>
  );
}

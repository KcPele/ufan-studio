import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PricingNotice } from "@/components/services/PricingNotice";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { CallToAction } from "@/components/ui/CallToAction";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pricingNotice, services } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Comics and sequential art, illustration and character design, animation and storyboards from Ufan Studio, with starting prices, turnaround times and what each service includes.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Section>
        <SectionHeading
          as="h1"
          eyebrow="Services"
          title="What we make, what it costs and how long it takes."
          intro="From the first concept to finished artwork, we provide illustration and visual production services for projects of different sizes and creative directions. Whether you’re an independent creator developing your first comic, a publisher preparing a new title or a studio looking for production support, we can work with you at the stage your project requires."
        />
        <PricingNotice title={pricingNotice.title} body={pricingNotice.body} />
        {services.map((service, index) => (
          <ServiceDetail key={service.slug} service={service} index={index} />
        ))}
      </Section>

      <CallToAction title="Need a quote?" body="Send us your brief, script, references or an outline of what you have in mind. We’ll review the requirements and get back to you with a quotation and a proposed production schedule." />
    </>
  );
}

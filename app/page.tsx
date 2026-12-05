import { Hero } from "@/components/home/Hero";
import { ServiceBlocks } from "@/components/home/ServiceBlocks";
import { Reviews } from "@/components/home/Reviews";
import { TrustStrip } from "@/components/home/TrustStrip";
import type { Metadata } from "next";
import { CallToAction } from "@/components/ui/CallToAction";
import { FixedBackdrop } from "@/components/ui/FixedBackdrop";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StripGallery, type StripItem } from "@/components/ui/StripGallery";
import { TextLink } from "@/components/ui/TextLink";
import { caseStudies } from "@/content/case-studies";
import { heroImages, homeBackgrounds } from "@/content/images";
import { featuredTestimonial, reviews, reviewSource } from "@/content/reviews";
import { services } from "@/content/services";
import { homeHeadline, trustStats } from "@/content/studio";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featuredWork: StripItem[] = caseStudies.slice(0, 4).map((study) => ({
  ...study.images[0],
  title: study.title,
  label: study.category,
  caption: study.summary,
  href: `/work#${study.slug}`,
  linkText: "View case study",
}));

export default function HomePage() {
  return (
    <>
      <FixedBackdrop image={homeBackgrounds[0]}>
        <Hero
          title={homeHeadline.title}
          intro={homeHeadline.intro}
          images={heroImages}
        />

        <Section tone="clear" label="Studio credentials">
          <TrustStrip stats={trustStats} />
        </Section>

        <Section tone="clear">
          <SectionHeading
            eyebrow="Selected work"
            title="Here are some of our clients project."
          />
          <StripGallery items={featuredWork} label="Featured case studies" />
          <p className={styles.more}>
            <TextLink href="/work">
              See every case study and the full gallery
            </TextLink>
          </p>
        </Section>
      </FixedBackdrop>

      <FixedBackdrop image={homeBackgrounds[1]}>
        <Section tone="clear" id="reviews">
          <SectionHeading eyebrow="Reviews" title="What our clients say." />
          <Reviews
            testimonial={featuredTestimonial}
            reviews={reviews}
            source={reviewSource}
          />
        </Section>

        <Section tone="clear">
          <SectionHeading
            eyebrow="What we do"
            title="Three disciplines, one production team."
          />
          <ServiceBlocks
            services={services.filter((service) => service.featured)}
          />
        </Section>
      </FixedBackdrop>

      <CallToAction />
    </>
  );
}

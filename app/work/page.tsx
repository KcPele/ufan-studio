import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { CaseStudyArticle } from "@/components/work/CaseStudyArticle";
import { StripGallery } from "@/components/ui/StripGallery";
import { CallToAction } from "@/components/ui/CallToAction";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies, galleryRows } from "@/content/case-studies";
import { workBackdrop } from "@/content/images";
import styles from "./work.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Case studies by Ufan Studio: a climate change education comic for the Caribbean, characters and covers for independent creators, fantasy world development and manga.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <div className={styles.intro}>
        <Image
          src={workBackdrop.src}
          alt=""
          fill
          preload
          sizes="100vw"
          className={styles.backdrop}
        />
        <Section tone="clear">
          <SectionHeading
            as="h1"
            eyebrow="Work"
            title="Case studies"
            intro="A selection of projects we’ve had the opportunity to work on, across comics, illustration, character development and visual storytelling. Each project has its own brief, creative direction and production process."
          />
          <nav aria-label="Case studies">
            <ol className={styles.toc}>
              {caseStudies.map((study) => (
                <li key={study.slug}>
                  <a href={`#${study.slug}`}>{study.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </Section>
      </div>

      {caseStudies.map((study, index) => (
        <CaseStudyArticle key={study.slug} study={study} index={index} />
      ))}

      <Section tone="surface" id="gallery">
        <SectionHeading
          eyebrow="Gallery"
          title="More from the studio"
          intro="A closer look at the characters, illustrations, covers, environments and other artwork coming out of Ufan."
        />
        <div className={styles.rows}>
          {galleryRows.map((row, index) => (
            <StripGallery
              key={index}
              items={row}
              label={`More work, set ${index + 1}`}
            />
          ))}
        </div>
      </Section>

      <CallToAction body="Have a project that needs illustration, comics, animation or visual development? Tell us about it." />
    </>
  );
}

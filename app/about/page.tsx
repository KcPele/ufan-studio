import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { Credentials } from "@/components/about/Credentials";
import { TeamGrid } from "@/components/about/TeamGrid";
import { CallToAction } from "@/components/ui/CallToAction";
import { Backdrop } from "@/components/ui/Backdrop";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { backdrops, teamPhoto } from "@/content/images";
import { site } from "@/content/site";
import { founderNote, studioStory, team } from "@/content/studio";
import styles from "./about.module.css";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `Ufan Studio is a registered Nigerian creative studio in Abuja (CAC ${site.cacNumber}), founded in ${site.founded} and a member of CAFCI. Meet the founders and team.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Backdrop image={backdrops.about} preload>
        <Section tone="clear">
          <div className={styles.intro}>
            <SectionHeading
              as="h1"
              eyebrow="About"
              title="A production studio for drawn stories."
            />
            <div className={styles.story}>
              {studioStory.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Section>
      </Backdrop>

      <Section tone="surface">
        <div className={styles.founder}>
          <h2 className={styles.founderTitle}>{founderNote.heading}</h2>
          <p className={styles.founderBody}>{founderNote.body}</p>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Team"
          title="The people on your project"
          intro="Every page passes through a small team of artists, each with a clear role. You will know who is working on your project and what they are responsible for."
        />
        <Image
          src={teamPhoto.src}
          alt={teamPhoto.alt}
          width={teamPhoto.width}
          height={teamPhoto.height}
          sizes="(min-width: 1280px) 1280px, 100vw"
          className={styles.teamPhoto}
        />
        <TeamGrid members={team} />
      </Section>

      <Section tone="surface">
        <Credentials />
      </Section>

      <CallToAction body="If you have a project in mind, we’d be happy to discuss it. Tell us what you’re working on and where you need creative support." />
    </>
  );
}

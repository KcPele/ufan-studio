import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formattedAddress, site } from "@/content/site";
import styles from "./contact.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Tell ${site.name} about your comic, illustration, animation or storyboard project. Email ${site.email}; we reply within two working days.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section>
      <div className={styles.layout}>
        <div>
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Start a project"
            intro="You don’t need to have everything figured out before getting in touch. A brief description, some references and an idea of your timeline are a good place to start. We review every enquiry and aim to respond within two working days."
          />
          <dl className={styles.details}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={site.instagram.url} rel="noopener noreferrer" target="_blank">
                  {site.instagram.handle}
                </a>
              </dd>
            </div>
            <div>
              <dt>Studio</dt>
              <dd>{formattedAddress}</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}

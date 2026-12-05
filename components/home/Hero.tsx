import type { Artwork } from "@/content/images";
import { Backdrop } from "@/components/ui/Backdrop";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";
import styles from "./Hero.module.css";

type Props = {
  title: string;
  intro: string;
  images: Artwork[];
  /** Translucent artwork behind the headline. */
  backdrop: Artwork;
};

/**
 * Lead cover, headline over a translucent backdrop, then the remaining covers.
 * Covers are never cropped: on wide screens their sides are filled with a blur.
 */
export function Hero({ title, intro, images, backdrop }: Props) {
  const [lead, ...rest] = images;

  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <FramedImage image={lead} preload sizes="100vw" className={styles.lead} />

      <Backdrop image={backdrop}>
        <Container className={styles.copy}>
          <h1 id="home-title" className={styles.title}>
            {title}
          </h1>
          <div className={styles.side}>
            <p className={styles.intro}>{intro}</p>
            <div className={styles.actions}>
              <Button href="/contact">Start a project</Button>
              <Button href="/work" variant="secondary">
                See the work
              </Button>
            </div>
          </div>
        </Container>
      </Backdrop>

      {rest.length > 0 && (
        <div className={styles.strip}>
          {rest.map((image) => (
            <FramedImage
              key={image.src}
              image={image}
              sizes="(min-width: 800px) 50vw, 100vw"
              className={styles.stripItem}
            />
          ))}
        </div>
      )}
    </section>
  );
}

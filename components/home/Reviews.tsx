import Image from "next/image";
import type { Review, Testimonial } from "@/content/reviews";
import styles from "./Reviews.module.css";

type Props = {
  testimonial: Testimonial;
  reviews: Review[];
  source: string;
};

function Stars({ rating }: { rating: number }) {
  return (
    <p className={styles.stars} aria-label={`Rated ${rating} out of 5`}>
      <span aria-hidden="true">{"★".repeat(Math.round(rating))}</span>
    </p>
  );
}

/** A featured client letter followed by short marketplace reviews. */
export function Reviews({ testimonial, reviews, source }: Props) {
  return (
    <div className={styles.reviews}>
      <figure className={styles.featured}>
        <blockquote className={styles.letter}>
          {testimonial.quote.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </blockquote>
        <figcaption className={styles.author}>
          {testimonial.logo && (
            <Image
              src={testimonial.logo.src}
              alt={testimonial.logo.alt}
              width={testimonial.logo.width}
              height={testimonial.logo.height}
              sizes="72px"
              className={styles.logo}
            />
          )}
          <span>
            <strong className={styles.name}>{testimonial.name}</strong>
            <span className={styles.role}>
              {testimonial.role}, {testimonial.organisation}
            </span>
          </span>
        </figcaption>
      </figure>

      <div>
        <p className={styles.source}>{source}</p>
        <ul className={styles.grid}>
          {reviews.map((review) => (
            <li key={review.quote.slice(0, 32)} className={styles.card}>
              <Stars rating={review.rating} />
              <blockquote className={styles.quote}>
                <p>{review.quote}</p>
              </blockquote>
              <p className={styles.reviewer}>
                {review.reviewer}
                <span>{review.country}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

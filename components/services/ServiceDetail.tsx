import Image from "next/image";
import type { Service } from "@/content/services";
import styles from "./ServiceDetail.module.css";

export function ServiceDetail({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <section
      id={service.slug}
      className={styles.service}
      aria-labelledby={`${service.slug}-title`}
    >
      <div className={styles.heading}>
        <span className={styles.number}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 id={`${service.slug}-title`} className={styles.title}>
          {service.title}
        </h2>
      </div>

      <div className={styles.body}>
        <Image
          src={service.image.src}
          alt={service.image.alt}
          width={service.image.width}
          height={service.image.height}
          sizes="(min-width: 900px) 60vw, 100vw"
          className={styles.image}
        />

        <div className={styles.description}>
          {service.description.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <div>
          <h3 className={styles.label}>What we offer</h3>
          <ul className={styles.list}>
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.terms}>
          <dl className={styles.termsList}>
            <div>
              <dt>Starting price</dt>
              <dd>{service.startingPrice}</dd>
            </div>
            <div>
              <dt>Typical turnaround</dt>
              <dd>{service.turnaround}</dd>
            </div>
          </dl>
          <p className={styles.note}>{service.priceNote}</p>
        </div>
      </div>
    </section>
  );
}

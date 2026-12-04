import styles from "./PricingNotice.module.css";

/** Boxed notice under the Services introduction, styled so it can't be skipped. */
export function PricingNotice({ title, body }: { title: string; body: string }) {
  return (
    <aside className={styles.notice} aria-labelledby="pricing-notice-title">
      <p className={styles.eyebrow}>Pricing notice</p>
      <h2 id="pricing-notice-title" className={styles.title}>
        {title}
      </h2>
      <p className={styles.body}>{body}</p>
    </aside>
  );
}

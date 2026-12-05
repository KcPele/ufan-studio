import Image from "next/image";
import type { Artwork } from "@/content/images";
import styles from "./FixedBackdrop.module.css";

type Props = {
  image: Artwork;
  children: React.ReactNode;
};

/**
 * A full-screen artwork that stays still while the content inside scrolls over it.
 * The image only shows within this block, so stacking two blocks swaps the
 * background halfway down the page. Put sections inside with tone="clear".
 */
export function FixedBackdrop({ image, children }: Props) {
  return (
    <div className={styles.block}>
      <div className={styles.layer} aria-hidden="true">
        <Image
          src={image.src}
          alt=""
          fill
          sizes="100vw"
          className={styles.image}
        />
      </div>
      {children}
    </div>
  );
}

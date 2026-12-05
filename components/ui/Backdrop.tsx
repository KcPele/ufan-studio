import Image from "next/image";
import type { Artwork } from "@/content/images";
import styles from "./Backdrop.module.css";

type Props = {
  image: Artwork;
  children: React.ReactNode;
  /** Load the image straight away (for content near the top of the page). */
  preload?: boolean;
};

/** Content laid over a dimmed, translucent artwork. Put sections inside with tone="clear". */
export function Backdrop({ image, children, preload }: Props) {
  return (
    <div className={styles.backdrop}>
      <Image
        src={image.src}
        alt=""
        fill
        preload={preload}
        sizes="100vw"
        className={styles.image}
      />
      {children}
    </div>
  );
}

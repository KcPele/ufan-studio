import Image from "next/image";
import type { Artwork } from "@/content/images";
import styles from "./FramedImage.module.css";

type Props = {
  image: Artwork;
  sizes: string;
  preload?: boolean;
  className?: string;
};

/**
 * Shows the whole artwork, never cropped. On phones the frame takes the image's
 * own shape; where the frame is wider (desktop), a blurred copy fills the sides.
 */
export function FramedImage({ image, sizes, preload, className = "" }: Props) {
  return (
    <div
      className={`${styles.frame} ${className}`}
      style={
        { "--ratio": `${image.width} / ${image.height}` } as React.CSSProperties
      }
    >
      <Image
        src={image.src}
        alt=""
        aria-hidden="true"
        fill
        sizes={sizes}
        preload={preload}
        className={styles.blur}
      />
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={styles.image}
      />
    </div>
  );
}

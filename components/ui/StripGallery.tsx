"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Piece } from "@/content/images";
import styles from "./StripGallery.module.css";

export type StripItem = Piece & {
  /** Heading in the open panel. */
  title: string;
  /** Name on the closed strip; defaults to title. Keep it short. */
  label?: string;
  caption: string;
  /** Optional link shown in the open panel. */
  href?: string;
  linkText?: string;
};

/** Delay before a mouse hover opens a strip, so sweeping across the row doesn't flicker. */
const HOVER_INTENT_MS = 140;
/** Horizontal distance a touch has to travel to count as a swipe between stages. */
const SWIPE_PX = 40;

const sizes = "(min-width: 800px) 70vw, 100vw";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * One wide open panel plus narrow greyscale strips. Clicking (or resting a mouse
 * on) a strip opens it. The open panel shows the whole artwork, uncropped.
 * A piece with `stages` (sketch, inks, colour…) opens on the finished artwork and
 * gets arrows and stage buttons to step back through how it was made.
 */
export function StripGallery({ items, label }: { items: StripItem[]; label: string }) {
  const [active, setActive] = useState(0);
  /** Stage shown in the open panel; null means the finished artwork (last stage). */
  const [stage, setStage] = useState<number | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const swipeStart = useRef<number | null>(null);

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const open = (index: number) => {
    if (index === active) return;
    setActive(index);
    setStage(null);
  };

  const hoverOpen = (index: number) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => open(index), HOVER_INTENT_MS);
  };

  const activeStages = items[active]?.stages;
  const current = activeStages ? (stage ?? activeStages.length - 1) : 0;

  const step = (delta: number) => {
    if (!activeStages) return;
    const next = current + delta;
    if (next >= 0 && next < activeStages.length) setStage(next);
  };

  return (
    <ul
      className={styles.gallery}
      aria-label={label}
      style={{ "--count": items.length } as React.CSSProperties}
      onPointerLeave={() => clearTimeout(hoverTimer.current)}>
      {items.map((item, index) => {
        const isActive = index === active;
        const stages = isActive ? item.stages : undefined;
        return (
          <li
            key={item.src}
            className={`${styles.panel} ${isActive ? styles.active : ""}`}
            onKeyDown={
              stages
                ? (event) => {
                    if (event.key === "ArrowLeft") step(-1);
                    if (event.key === "ArrowRight") step(1);
                  }
                : undefined
            }
            onPointerDown={stages ? (event) => event.pointerType !== "mouse" && (swipeStart.current = event.clientX) : undefined}
            onPointerUp={
              stages
                ? (event) => {
                    if (swipeStart.current === null) return;
                    const distance = event.clientX - swipeStart.current;
                    swipeStart.current = null;
                    if (Math.abs(distance) > SWIPE_PX) step(distance < 0 ? 1 : -1);
                  }
                : undefined
            }>
            <button
              type="button"
              className={styles.trigger}
              aria-expanded={isActive}
              aria-label={isActive ? undefined : `Show ${item.title}`}
              onClick={() => {
                clearTimeout(hoverTimer.current);
                open(index);
              }}
              onPointerEnter={(event) => event.pointerType === "mouse" && hoverOpen(index)}
            >
              <Image src={item.src} alt={isActive ? (stages?.[current].alt ?? item.alt) : ""} fill sizes={sizes} className={styles.strip} />
              {stages ? (
                stages.map((s, i) => (
                  <Image
                    key={s.src}
                    src={s.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes={sizes}
                    className={`${styles.full} ${i === current ? styles.stageShown : styles.stageHidden}`}
                  />
                ))
              ) : (
                <Image src={item.src} alt="" aria-hidden="true" fill sizes={sizes} className={styles.full} />
              )}
              <span className={styles.label}>{item.label ?? item.title}</span>
            </button>

            {stages && (
              <>
                <button
                  type="button"
                  className={`${styles.arrow} ${styles.prev}`}
                  onClick={() => step(-1)}
                  disabled={current === 0}
                  aria-label={current > 0 ? `Previous stage: ${stages[current - 1].label}` : "Previous stage"}
                >
                  <Chevron direction="left" />
                </button>
                <button
                  type="button"
                  className={`${styles.arrow} ${styles.next}`}
                  onClick={() => step(1)}
                  disabled={current === stages.length - 1}
                  aria-label={current < stages.length - 1 ? `Next stage: ${stages[current + 1].label}` : "Next stage"}
                >
                  <Chevron direction="right" />
                </button>
              </>
            )}

            <div className={styles.caption}>
              <strong>{item.title}</strong>
              <span>{item.caption}</span>
              {stages && (
                <div className={styles.stages} role="group" aria-label="Production stages">
                  {stages.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      className={styles.stage}
                      aria-pressed={i === current}
                      onClick={() => setStage(i)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
              {item.href && (
                <Link href={item.href} className={styles.link}>
                  {item.linkText ?? "View"} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

import Image from "next/image";
import { ViewTransition } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Artwork } from "@/components/home/artwork";
import { Reveal } from "./reveal";
import css from "./collage.module.css";

/** Values for the desktop, tablet and phone frames, in that order. */
export type Trio = readonly [number, number, number];

/** Bounding box in frame pixels: [left, top, width, height, scale]. Scale defaults to 1. */
export type Box = readonly [number, number, number, number, number?];

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Length in the current piece's own pixels. */
export const k = (n: number) => `calc(${n} * var(--k))`;

export const fs = ([d, t, p]: Trio): Vars => ({
  "--fs-d": d,
  "--fs-t": t,
  "--fs-p": p,
});

const centre = ([l, t, w, h]: Box) =>
  [+(l + w / 2).toFixed(2), +(t + h / 2).toFixed(2)] as const;

type Placement = {
  d: Box;
  t: Box;
  p?: Box;
  /** Rotation in degrees. */
  r?: number;
  rPhone?: number;
};

function place({ d, t, p, r = 0, rPhone = r }: Placement): Vars {
  const phone = p ?? t;
  const [xd, yd] = centre(d);
  const [xt, yt] = centre(t);
  const [xp, yp] = centre(phone);
  return {
    "--x-d": xd,
    "--y-d": yd,
    "--x-t": xt,
    "--y-t": yt,
    "--x-p": xp,
    "--y-p": yp,
    "--s-d": d[4] ?? 1,
    "--s-t": t[4] ?? 1,
    "--s-p": phone[4] ?? 1,
    "--r-d": `${r}deg`,
    "--r-p": `${rPhone}deg`,
  };
}

const cx = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ");

export function Board({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className={css.board}>
        <div className={css.canvas}>
          <Reveal />
          {children}
        </div>
      </div>
    </ViewTransition>
  );
}

/** `from` and `to` are the frame y positions this section covers. */
export function Section({
  id,
  from,
  to,
  label,
  media = 1,
  columns = media,
  tight,
  loosen = 0,
  children,
}: {
  id?: string;
  from: Trio;
  to: Trio;
  label?: string;
  /** Desktop only: scale for the pictures in this section. Text keeps its size. */
  media?: number;
  /** Desktop only: how close the columns sit, 1 is as in Figma. Follows `media` by default. */
  columns?: number;
  /** Pull the section up towards the one before it. Titled sections always do this. */
  tight?: boolean;
  /** Extra space above, for a section that starts right under something. */
  loosen?: number;
  children: ReactNode;
}) {
  const style: Vars = {
    "--loosen": loosen,
    "--media": media,
    "--media-x": columns,
    "--oy-d": from[0],
    "--oy-t": from[1],
    "--oy-p": from[2],
    "--h-d": to[0] - from[0],
    "--h-t": to[1] - from[1],
    "--h-p": to[2] - from[2],
  };
  return (
    <section id={id} aria-label={label} className={cx(css.section, tight && css.tight)} style={style}>
      {children}
    </section>
  );
}

export function SectionHead({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx(css.gutter, css.sectionHead)}>
      <h2 className={css.heading}>{title}</h2>
      {children}
    </div>
  );
}

/** Pieces inside a group straighten together on hover or keyboard focus. */
export function Group({ children }: { children: ReactNode }) {
  return <div className={css.group}>{children}</div>;
}

export function Piece({
  children,
  className,
  style,
  lift,
  w,
  h,
  ...at
}: Placement & {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  lift?: boolean;
  /** Size at scale 1. Leave out to size by content. */
  w?: number;
  h?: number;
}) {
  return (
    <div
      data-reveal
      className={cx(css.piece, lift && css.lift, !at.p && css.notOnPhone, className)}
      style={{ ...place(at), width: w && k(w), height: h && k(h), ...style }}
    >
      {children}
    </div>
  );
}

export function Tape({ w, h, ...at }: Placement & { w: number; h: number }) {
  return <Piece {...at} w={w} h={h} className={css.tape} />;
}

export function Stamp({
  size,
  children,
  ...at
}: Placement & { size: Trio; children: ReactNode }) {
  return (
    <Piece {...at} className={cx(css.stamp, css.fs)} style={fs(size)}>
      {children}
    </Piece>
  );
}

/** An absolutely placed picture inside a piece. */
export function Pic({
  src,
  x = 0,
  y = 0,
  w,
  h,
  alt = "",
  style,
  priority,
}: {
  src: string;
  x?: number;
  y?: number;
  w: number;
  h: number;
  alt?: string;
  style?: CSSProperties;
  priority?: boolean;
}) {
  return (
    <span
      className={cx(css.layer, /-paper(-edge)?.svg$/.test(src) && css.torn)}
      style={{ left: k(x), top: k(y), width: k(w), height: k(h), ...style }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${Math.ceil(w * 1.5)}px`}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        unoptimized={src.endsWith(".svg")}
        className="object-cover"
        style={{ borderRadius: "inherit" }}
      />
    </span>
  );
}

/** A torn paper card built from its layers. */
export function TornCard({ art }: { art: Artwork }) {
  return (
    <>
      <span className={css.layer} style={{ inset: art.inset }}>
        <Image src={art.paper} alt="" fill unoptimized />
      </span>
      {art.layers.map((l, i) => {
        const style: CSSProperties = {
          background: l.fill,
          borderRadius: l.radius && k(l.radius),
          // No shadow under pictures: a filter would soften them once the card is tilted.
          boxShadow:
            l.shadow && !l.src
              ? `0 ${k(l.shadow[0])} ${k(l.shadow[1])} ${l.shadow[2]}`
              : undefined,
        };
        return l.src ? (
          <Pic key={i} src={l.src} x={l.x} y={l.y} w={l.w} h={l.h} style={style} />
        ) : (
          <span
            key={i}
            className={css.layer}
            style={{ left: k(l.x), top: k(l.y), width: k(l.w), height: k(l.h), ...style }}
          />
        );
      })}
    </>
  );
}

export { css as collage, cx, place };
export type { Placement, Vars };

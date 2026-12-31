import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  Board,
  collage as css,
  cx,
  fs,
  k,
  Piece,
  Pic,
  Section,
} from "@/components/collage/collage";
import type { Box, Placement, Trio, Vars } from "@/components/collage/collage";
import { SiteMenu } from "@/components/site-menu";
import styles from "./case-study.module.css";

/** Top left corner and optional size in frame pixels: [x, y, width, height]. */
export type Spot = readonly [number, number, number?, number?];
export type Spots = { d: Spot; t: Spot; p: Spot };

const u = (n: number | undefined, fallback: string) =>
  n === undefined ? fallback : `calc(${n} * var(--u))`;

function spots({ d, t, p }: Spots): Vars {
  return {
    "--x-d": d[0],
    "--y-d": d[1],
    "--w-d": u(d[2], "max-content"),
    "--h-d": u(d[3], "auto"),
    "--x-t": t[0],
    "--y-t": t[1],
    "--w-t": u(t[2], "max-content"),
    "--h-t": u(t[3], "auto"),
    "--x-p": p[0],
    "--y-p": p[1],
    "--w-p": u(p[2], "max-content"),
    "--h-p": u(p[3], "auto"),
  };
}

export function Text({
  as: Tag = "p",
  size,
  className,
  children,
  ...at
}: Spots & {
  as?: "p" | "h1" | "h2" | "h3" | "span" | "div";
  size: Trio;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cx(styles.at, styles.text, css.fs, className)}
      style={{ ...spots(at), ...fs(size) }}
    >
      {children}
    </Tag>
  );
}

/** A picture that sits straight on the page, such as a logo in the hero. */
export function Picture({
  src,
  alt = "",
  priority,
  ...at
}: Spots & { src: string; alt?: string; priority?: boolean }) {
  return (
    <span data-reveal className={cx(styles.at, styles.picture)} style={spots(at)}>
      <Image
        src={src}
        unoptimized={src.endsWith(".svg")}
        alt={alt}
        fill
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        sizes={`(min-width: 1200px) ${at.d[2]}px, ${Math.ceil((at.t[2] ?? 0) * 1.3)}px`}
        className="object-cover"
      />
    </span>
  );
}

export function Note({
  title,
  width = 400,
  plain,
  children,
  ...at
}: Placement & {
  title?: string;
  /** Desktop width. Tablet and phone notes are always the same size. */
  width?: number;
  plain?: boolean;
  children: ReactNode;
}) {
  const style: Vars = { "--note-w": width };
  return (
    <Piece {...at} className={cx(css.shadow, styles.note, plain && styles.plain)} style={style}>
      {title && <h2 className={styles.noteTitle}>{title}</h2>}
      {children}
    </Piece>
  );
}

/** Width of a box before it was rotated, from its bounding box. */
function innerWidth([, , w, h]: Box, r: number) {
  const a = (Math.abs(r) * Math.PI) / 180;
  return (w * Math.cos(a) - h * Math.sin(a)) / Math.cos(2 * a);
}

/** An app screen. The picture can be taller than the frame, which then crops it. */
export function Screen({
  src,
  alt,
  w,
  h,
  imageHeight = h,
  offset = 0,
  radius = w * 0.07,
  r = 0,
  d,
  t,
  p,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  imageHeight?: number;
  offset?: number;
  radius?: number;
  r?: number;
  d: Box;
  t: Box;
  p: Box;
}) {
  const scaled = (box: Box): Box => [
    box[0],
    box[1],
    box[2],
    box[3],
    +(innerWidth(box, r) / w).toFixed(4),
  ];
  return (
    <Piece
      d={d}
      t={scaled(t)}
      p={scaled(p)}
      r={r}
      w={w}
      h={h}
      className={cx(styles.screen, css.media)}
      style={{ borderRadius: k(radius) }}
    >
      <Pic src={src} alt={alt} x={-1} y={offset - 1} w={w} h={imageHeight} />
    </Piece>
  );
}

/** A small paper label stuck on a screen. */
export function Chip({
  size,
  className,
  style,
  children,
  ...at
}: Placement & {
  size: Trio;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Piece {...at} className={cx(styles.chip, css.fs, className)} style={{ ...fs(size), ...style }}>
      {children}
    </Piece>
  );
}

export function Fidelity({ hi, ...at }: Placement & { hi?: boolean }) {
  return (
    <Chip {...at} r={2} size={[20, 17, 17]} className={hi ? "text-red" : "text-muted"}>
      {hi ? "hi-fi" : "lo-fi"}
    </Chip>
  );
}

export function Findings({
  title,
  color,
  items,
}: {
  title: string;
  color: string;
  items: { label: string; text: string }[];
}) {
  return (
    <div className={styles.findings} style={{ borderColor: color, color }}>
      <h2>{title}</h2>
      <dl>
        {items.map((item) => (
          <div key={item.label}>
            <dt className={styles.term}>{item.label}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The desktop hero is this much shorter than in Figma, which moves everything after it up. */
const HERO_CUT = 90;

type Paper = { src: string; inset: string };

/** Everything around a project's own sections: menu, torn hero, facts and links. */
export function CaseStudy({
  papers,
  hero,
  tag,
  facts,
  introStart,
  introEnd,
  introMedia,
  introLoosen,
  intro,
  children,
  next,
  end,
}: {
  papers: { d: Paper; t: Paper; p: Paper; box: Spots };
  hero: ReactNode;
  tag: Placement & { size: Trio; text: string };
  facts: Spots & { items: [term: string, value: string][] };
  /** Frame y of the bottom edge of the facts card. */
  introStart: Trio;
  /** Frame y where the first section after the introduction starts. */
  introEnd: Trio;
  /** Desktop scale for the pictures in the introduction. */
  introMedia?: number;
  introLoosen?: number;
  intro: ReactNode;
  children: ReactNode;
  next: { href: string; name: string };
  /** Frame y where the closing links start, and the height of the frame. */
  end: { from: Trio; to: Trio };
}) {
  const { size, text, ...tagAt } = tag;
  const { items, ...factsAt } = facts;
  const sheets = [
    [papers.d, styles.onlyDesktop],
    [papers.t, styles.onlyTablet],
    [papers.p, styles.onlyPhone],
  ] as const;
  const { from, to } = end;
  const y = (offset: Trio) => from.map((n, i) => +(n + offset[i]).toFixed(2)) as [number, number, number];
  const back = y([85, 75, 63]);
  return (
    <Board>
      <SiteMenu />
      <main className={css.dense}>
        <Section from={[0, 0, 0]} to={[introStart[0] - HERO_CUT, introStart[1], introStart[2]]} label="Introduction">
          <Text d={[80, 96]} t={[40, 84]} p={[20, 68]} size={[20.5, 19.5, 18]}>
            <Link href="/#projects" className={css.link}>
              Back to all projects
            </Link>
          </Text>
          <div className={styles.at} style={spots(papers.box)}>
            {sheets.map(([paper, className]) => (
              <span key={paper.src} className={cx(css.layer, className)} style={{ inset: paper.inset }}>
                <Image src={paper.src} alt="" fill unoptimized loading="eager" fetchPriority="high" />
              </span>
            ))}
          </div>
          {hero}
          <Piece {...tagAt} className={cx(css.stamp, styles.tag, css.fs)} style={fs(size)}>
            {text}
          </Piece>
          <dl data-reveal className={cx(styles.at, styles.facts)} style={spots(factsAt)}>
            {items.map(([term, value]) => (
              <div key={term}>
                <dt className={styles.term}>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section tight loosen={introLoosen} media={introMedia} from={introStart} to={introEnd} label="About this project">
          {intro}
        </Section>
        {children}
      </main>
      <Section tight loosen={20} from={from} to={to} label="More projects">
        <Text d={[80, from[0]]} t={[40, from[1]]} p={[20, from[2]]} size={[38, 30, 28]}>
          <Link href={next.href} className={css.link}>
            Next: {next.name}
          </Link>
        </Text>
        <Text d={[80, back[0]]} t={[40, back[1]]} p={[20, back[2]]} size={[20.5, 19.5, 18]}>
          <Link href="/#projects" className={css.link}>
            Back to all projects
          </Link>
        </Text>
        <Text d={[1268, back[0]]} t={[640, back[1]]} p={[289, back[2]]} size={[20.5, 19.5, 18]}>
          <a href="#top" className={css.link}>
            Back to top
          </a>
        </Text>
      </Section>
    </Board>
  );
}

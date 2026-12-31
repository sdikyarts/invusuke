import Link from "next/link";
import {
  collage as css,
  cx,
  fs,
  Group,
  k,
  Piece,
  Pic,
  Section,
  SectionHead,
  Stamp,
  Tape,
  TornCard,
} from "@/components/collage/collage";
import type { Trio } from "@/components/collage/collage";
import { artwork } from "./artwork";
import { sections } from "./sections";
import styles from "./projects.module.css";

function LookInside({
  slug,
  name,
  size,
  className,
  style,
}: {
  slug: string;
  name: string;
  size: Trio;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link
      href={`/projects/${slug}`}
      aria-label={`Look inside ${name}`}
      className={cx(css.link, css.fs, "whitespace-nowrap", className)}
      style={{ ...fs(size), lineHeight: 1.25, ...style }}
    >
      Look inside
    </Link>
  );
}

function StreamRace() {
  return (
    <Group>
      <Piece
        d={[72, 1095, 430.02, 306.32]}
        t={[40, 1588.59, 330, 235.08, 0.7674]}
        p={[22, 1377.91, 344, 245.05, 0.8]}
        r={-3.5}
        w={413.6}
        h={281.6}
        lift
        className={css.shadow}
      >
        <Pic src="/home/streamrace-paper.svg" w={413.6} h={281.6} />
        <h3>
          <Pic src="/home/stream-race-logo.svg" alt="StreamRace" x={61.6} y={47.52} w={290.4} h={187.44} />
        </h3>
      </Piece>
      <Piece
        d={[135.43, 1385.5, 357.02, 162.23]}
        t={[88.72, 1811.52, 274.33, 134.52, 0.7674]}
        p={[72.76, 1610.29, 285.88, 137.58, 0.8]}
        r={2}
        w={352}
        className={cx(css.shadow, "flex flex-col items-start bg-paper")}
        style={{ padding: k(22.88), gap: k(5.28) }}
      >
        <p className={css.fs} style={{ ...fs([20, 18, 18]), lineHeight: 1.22 }}>
          Which artist has more Spotify streams? Guess higher or lower, using
          lead streams or all credits.
        </p>
        <LookInside slug="streamrace" name="StreamRace" size={[21.12, 16.21, 16.9]} />
      </Piece>
      <Piece
        d={[130.7, 1329.39, 286.14, 71.97]}
        t={[85.05, 1768.46, 219.62, 55.05, 0.7674]}
        p={[68.96, 1565.39, 229.11, 57.6, 0.8]}
        r={-6}
        className={cx(css.shadow, styles.strip)}
      >
        HIGHER OR LOWER?
      </Piece>
      <Stamp
        d={[343.05, 1497.8, 146.44, 45.72]}
        t={[248.01, 1906.84, 116.33, 36.1]}
        p={[238.83, 1706.73, 117.15, 36.57]}
        r={-3}
        size={[20, 16, 16]}
      >
        Personal, 2026
      </Stamp>
    </Group>
  );
}

const receipt = [
  ["Shoes", "85"],
  ["Cart", "1"],
  ["Wishlist", "1"],
  ["Staff area", "1"],
];

function Sepatubysovan() {
  const rule = (
    <p aria-hidden="true" className="whitespace-nowrap">
      {"-".repeat(24)}
    </p>
  );
  return (
    <Group>
      <Piece
        d={[575.33, 1224.64, 324.59, 440.27]}
        t={[428.93, 1719.41, 282.28, 378.87, 0.8702]}
        p={[56.12, 1899.47, 294.37, 397.67, 0.9071]}
        r={2.5}
        w={306.24}
        h={427.3}
        className={cx(css.shadow, styles.receipt)}
      >
        <Pic src="/home/receipt-paper.svg" w={306.24} h={411.84} />
        <p className={styles.small}>An Indonesian-language shoe store</p>
        {rule}
        {receipt.map(([item, count]) => (
          <p key={item} className={styles.row}>
            <span>{item}</span> <span>{count}</span>
          </p>
        ))}
        {rule}
        <p className={cx(styles.row, "font-bold")}>
          <span>CHARGED</span> <span>Rp0</span>
        </p>
        <p className={styles.small}>
          Payments are fake, so please don&apos;t expect shoes.
        </p>
        <a
          href="https://sepatubysovan.vercel.app"
          target="_blank"
          rel="noopener"
          className={cx(css.link, "font-bold")}
        >
          Visit the store
        </a>
      </Piece>
      <Piece
        d={[540, 1095, 364.65, 217.68]}
        t={[398, 1606.59, 317.33, 189.43, 0.8702]}
        p={[24, 1781.87, 330.79, 197.47, 0.9071]}
        r={-4}
        w={352}
        h={193.6}
        lift
        className={css.shadow}
      >
        <Pic src="/home/sepatubysovan-paper.svg" w={352} h={193.6} />
        <h3>
          <Link href="/projects/sepatubysovan" className="absolute inset-0">
            <Pic src="/home/sepatubysovan-logo.svg" alt="sepatubysovan" x={36.08} y={31.68} w={279.84} h={131.12} />
          </Link>
        </h3>
      </Piece>
      <Tape
        d={[673.3, 1095.73, 98.05, 31.43]}
        t={[514, 1607.22, 85.33, 27.35, 0.8702]}
        p={[144.92, 1782.53, 88.95, 28.51, 0.9071]}
        r={3}
        w={96.8}
        h={26.4}
      />
      <Stamp
        d={[589.47, 1626.82, 329.74, 48.77]}
        t={[441.05, 2069.42, 286.41, 42.66]}
        p={[68.87, 2264.31, 299.36, 44.57]}
        r={-2}
        size={[20, 17.4, 18.14]}
      >
        Web internship, Imogi Indonesia, 2026
      </Stamp>
    </Group>
  );
}

const nodes = [
  { name: "A", x: 52.8, y: 179.96, chipX: 16.72, chipY: 227.04, degree: "0" },
  { name: "B", x: 53.68, y: 56.76, chipX: 18.04, chipY: 14.08, degree: "1" },
  { name: "C", x: 246.4, y: 56.76, chipX: 211.2, chipY: 14.08, degree: "?" },
  { name: "D", x: 246.84, y: 179.96, chipX: 211.2, chipY: 227.04, degree: "?" },
];

function TopOrme() {
  return (
    <Group>
      <Piece
        d={[960, 1093.42, 394.1, 469.49]}
        t={[40, 1989.09, 330.01, 395.74, 0.8371]}
        p={[22, 2350.22, 343.92, 409.86, 0.8726]}
        r={-2}
        w={378.4}
        lift
        className={cx(css.shadow, "flex flex-col bg-[#e2e8f0]")}
        style={{ padding: k(26.4), gap: k(8.8) }}
      >
        <h3 className="relative" style={{ height: k(50.16) }}>
          <Pic src="/home/top-orme-logo.svg" alt="TopORME" w={220} h={50.16} />
        </h3>
        <div aria-hidden="true" className={styles.graph}>
          <Pic src="/home/graph-lines.svg" w={325.6} h={264} />
          {nodes.map((n) => (
            <div key={n.name}>
              <span className={styles.node} style={{ left: k(n.x), top: k(n.y) }}>
                {n.name}
              </span>
              <span className={styles.degree} style={{ left: k(n.chipX), top: k(n.chipY) }}>
                In-Degree: {n.degree}
              </span>
            </div>
          ))}
        </div>
        <p className={css.fs} style={{ ...fs([20, 17, 17.5]), lineHeight: 1.22 }}>
          A topological sort worksheet with a tutorial and practice, built for a
          study on how students learn.
        </p>
        <LookInside
          slug="toporme"
          name="TopORME"
          size={[21.12, 17.68, 18.43]}
          className="absolute"
          style={{ left: k(261.36), top: k(38.72) }}
        />
      </Piece>
      <Tape
        d={[1108.25, 1085, 97.66, 29.76]}
        t={[164.11, 1982.04, 81.76, 24.92, 0.8371]}
        p={[151.37, 2342.87, 85.22, 25.97, 0.8726]}
        r={2}
        w={96.8}
        h={26.4}
      />
      <Stamp
        d={[1099.45, 1554.53, 244.79, 45.8]}
        t={[156.73, 2375.09, 205.6, 38.44]}
        p={[143.68, 2752.6, 213.52, 40.15]}
        r={2}
        size={[20, 16.74, 17.45]}
      >
        Undergraduate thesis, 2026
      </Stamp>
    </Group>
  );
}

function MusiDoku() {
  const thirds = [0, 1, 2];
  return (
    <Group>
      <Piece
        d={[76, 1567, 381.9, 396.23]}
        t={[398, 2148.08, 316.95, 328.84, 0.8299]}
        p={[24, 2826.75, 330.4, 342.79, 0.8651]}
        r={-1.8}
        w={370}
        h={384.8}
        lift
        className={cx(css.shadow, "text-[#051411]")}
      >
        <Pic src="/home/musidoku-paper.svg" w={370} h={384.8} />
        <h3 className={styles.musidoku}>MusiDoku</h3>
        <div aria-hidden="true">
          {thirds.map((i) => (
            <div key={i}>
              <span className={styles.category} style={{ left: k(100.64 + 78.44 * i), top: k(76.96), width: k(68.08) }}>
                Category
              </span>
              <span className={styles.category} style={{ left: k(29.6), top: k(127.28 + 68.08 * i), width: k(60.68) }}>
                Category
              </span>
              {thirds.map((j) => (
                <span
                  key={j}
                  className={styles.cell}
                  style={{
                    left: k(97.68 + 78.44 * j),
                    top: k(108.04 + 68.08 * i),
                    background: i === j ? "#bde1db" : "#cfe2f2",
                  }}
                >
                  {i === j && "?"}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p
          className={cx(css.layer, css.fs, "text-ink")}
          style={{ ...fs([17, 17, 17]), left: k(29.6), top: k(322.64), width: k(303.4), lineHeight: 1.22 }}
        >
          Find an artist who fits both the row and the column. You get nine
          guesses.
        </p>
        <LookInside
          slug="musidoku"
          name="MusiDoku"
          size={[17.76, 14.74, 15.37]}
          className="absolute"
          style={{ left: k(259.74), top: k(34.04) }}
        />
      </Piece>
      <Stamp
        d={[343.3, 1945.15, 130.33, 40.79]}
        t={[619.84, 2461.57, 114.57, 35.1]}
        p={[255.24, 3153.97, 115.32, 35.53]}
        r={3}
        size={[18, 16, 16]}
      >
        Personal, 2025
      </Stamp>
    </Group>
  );
}

function Sibangku() {
  return (
    <Group>
      <Piece
        d={[500, 1702.98, 375.36, 270.04]}
        t={[40, 2465.34, 330, 237.41, 0.8792]}
        p={[22, 3225.88, 344, 247.48, 0.9165]}
        r={2}
        w={artwork.sibangku.w}
        h={artwork.sibangku.h}
        lift
      >
        <Link href="/projects/sibangku" tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <TornCard art={artwork.sibangku} />
        </Link>
      </Piece>
      <Tape
        d={[522.83, 1685, 80.01, 67.07]}
        t={[60.07, 2449.53, 70.34, 58.97, 0.8792]}
        p={[42.93, 3209.4, 73.33, 61.47, 0.9165]}
        r={36}
        w={81.9}
        h={23.4}
      />
      <Piece
        d={[864.26, 1771.62, 278.29, 270.57]}
        t={[423.86, 2519.56, 278.29, 270.57]}
        p={[96.8, 3449.47, 278.29, 270.57]}
        r={-3}
        w={265.2}
        className={cx(css.shadow, "z-1 bg-sticky")}
        style={{ padding: k(20.28) }}
      >
        <h3 style={{ fontSize: k(24.96), lineHeight: 1.25 }}>
          <Link href="/projects/sibangku" className={css.link}>
            SIBANGKU
          </Link>
        </h3>
        <p style={{ fontSize: k(21), lineHeight: 1.2, marginBlock: k(6.24) }}>
          Helps students find their exam seat. A team project for my Software
          Engineering Project course. I worked on it in all four sprints.
        </p>
        <p className="text-red" style={{ fontSize: k(18), lineHeight: 1.25 }}>
          2026
        </p>
      </Piece>
    </Group>
  );
}

function ThisWebsite() {
  return (
    <Group>
      <Piece
        d={[1149, 1685.86, 274.72, 160.39]}
        t={[60.76, 2744.6, 274.72, 160.39]}
        p={[22, 3753.9, 274.72, 160.39]}
        r={3.5}
        w={266.4}
        className={cx(css.shadow, "bg-sticky")}
        style={{ padding: k(19.24) }}
      >
        <h3 style={{ fontSize: k(22.2), lineHeight: 1.25 }}>
          <Link href="/projects/this-website" className={css.link}>
            This website
          </Link>
        </h3>
        <p style={{ fontSize: k(20), lineHeight: 1.2, marginTop: k(5.92) }}>
          It was the default Next.js template until I worked out what I wanted
          it to look like.
        </p>
      </Piece>
      <Stamp
        d={[1306.7, 1680, 130.79, 43]}
        t={[218.46, 2738.74, 130.79, 43]}
        p={[179.7, 3748.04, 130.79, 43]}
        r={4}
        size={[18, 18, 18]}
      >
        Personal, 2026
      </Stamp>
    </Group>
  );
}

export function Projects() {
  return (
    <Section id="projects" {...sections.projects}>
      <SectionHead title="Other things I've built" />
      <StreamRace />
      <Sepatubysovan />
      <TopOrme />
      <MusiDoku />
      <Sibangku />
      <ThisWebsite />
    </Section>
  );
}

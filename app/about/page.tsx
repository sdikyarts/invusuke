import type { Metadata } from "next";
import { Text } from "@/components/case-study/case-study";
import { Board, collage as css, cx, Piece, Section, Tape } from "@/components/collage/collage";
import type { Placement, Trio, Vars } from "@/components/collage/collage";
import card from "@/components/home/who.module.css";
import { PageEnd, PageIntro } from "@/components/page/page";
import { SiteMenu } from "@/components/site-menu";
import { GITHUB_URL } from "@/lib/links";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Who's invusuke?",
  description: "Computer science student. The tools I use, how I got here, and what I'm learning now.",
};

const y = {
  content: [250, 226.69, 188.34],
  end: [1120.17, 1748.26, 1829.56],
  bottom: [1204, 1830, 1891],
} satisfies Record<string, Trio>;

const details = [
  ["NAME", "nice try"],
  ["STUDIES", "Computer Science"],
  ["MAKES", "Software, websites, interfaces"],
  ["CURRENTLY", 'Trying to teach a computer what "stimulating" sounds like'],
];

const tools = [
  ["Most of my websites", "Next.js, React, TypeScript, Tailwind"],
  ["SIBANGKU", "Django, Python"],
  ["Databases", "Postgres on Neon, Drizzle"],
  ["Tests", "Vitest"],
  ["Design", "Figma"],
  ["Data science and ML", "Python, for decibored"],
];

const experience = [
  ["2026 to now", "Web intern, Imogi Indonesia"],
  ["2026 to now", "Undergraduate thesis, TopORME"],
  ["2025", "UI/UX design intern, Qbit"],
  ["2024", "UI/UX designer, OKK UI 2024"],
];

function Sheet({
  title,
  titleClass,
  rows,
  widths: [wide, phone, label],
  line,
  ...at
}: Placement & {
  title: string;
  titleClass?: string;
  rows: string[][];
  /** Sheet width, sheet width on phones, and width of the label column. */
  widths: Trio;
  line: string;
}) {
  const style: Vars = { "--w-wide": wide, "--w-phone": phone, "--label": label, "--line": line };
  return (
    <Piece {...at} className={styles.sheet} style={style}>
      <h2 className={titleClass}>{title}</h2>
      <dl>
        {rows.map(([term, value]) => (
          <div key={value} className={styles.row}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Piece>
  );
}

export default function About() {
  return (
    <Board>
      <SiteMenu />
      <main>
        <PageIntro title="Who's invusuke?" size={[42, 36, 32]} to={[237, 221.69, 188.34]} />
        <Section from={y.content} to={y.end} label="About me">
          <Piece
            d={[76, 250, 576.92, 366.84]}
            t={[42, 226.69, 576.92, 366.84]}
            p={[22, 188.34, 357.09, 411.5]}
            r={-3}
            rPhone={-1.6}
            className={card.card}
          >
            <p className={card.band}>INVUSUKE</p>
            <span className={card.slot} />
            <p className={card.photo}>left blank on purpose</p>
            <dl className={card.details}>
              {details.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Piece>
          <Sheet
            title="Tools I use"
            rows={tools}
            widths={[572, 346, 184]}
            line="#dad6ce"
            d={[740, 250, 577.41, 399.63]}
            t={[152, 615.56, 577.41, 399.63]}
            p={[22, 631.03, 352.49, 472.39]}
            r={-0.8}
          />
          <Sheet
            title="How I got here"
            titleClass="text-red"
            rows={experience}
            widths={[510.4, 342, 105.6]}
            line="#a9c6de"
            d={[110, 668.86, 516.56, 310.3]}
            t={[38.14, 1059.19, 516.56, 310.3]}
            p={[17.43, 1137.42, 349.08, 348.93]}
            r={1.2}
          />
          <Tape
            d={[314.24, 655, 98.05, 31.43]}
            t={[250.2, 1042.13, 98.05, 31.43]}
            p={[146, 1120.35, 98.05, 31.43]}
            r={-3}
            w={96.8}
            h={26.4}
          />
          <Piece
            d={[820, 698.09, 373.31, 202.76]}
            t={[346.34, 1403.5, 373.31, 202.76]}
            p={[23.84, 1518.34, 337.84, 201.22]}
            r={2.5}
            className={cx(css.shadow, card.learning)}
          >
            Right now I&apos;m trying to learn how to read a spectrogram, and
            phase keeps confusing me.
          </Piece>
          <Tape
            d={[959.13, 690, 95.05, 31.96]}
            t={[490.25, 1386.97, 95.05, 31.96]}
            p={[150, 1501.82, 95.05, 31.96]}
            r={-4}
            w={93.5}
            h={25.5}
          />
          <Text d={[80, 1041.17]} t={[40, 1668.26]} p={[20, 1764.56]} size={[23, 23, 20.5]}>
            <a href={GITHUB_URL} target="_blank" rel="noopener" className={css.link}>
              Find me on GitHub
            </a>
          </Text>
        </Section>
      </main>
      <PageEnd y={y.end} to={y.bottom} />
    </Board>
  );
}

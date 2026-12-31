import type { Metadata } from "next";
import { CaseStudy, Note, Screen, Text } from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import {
  collage as css,
  Pic,
  Piece,
  Section,
  SectionHead,
  Tape,
} from "@/components/collage/collage";
import type { Box, Trio } from "@/components/collage/collage";
import styles from "./toporme.module.css";

export const metadata: Metadata = {
  title: "TopORME",
  description: "A thesis project that teaches topological sort step by step, built with Next.js.",
};

const dir = "/projects/toporme";

const y = {
  sorting: [807.16, 688.57, 846.4],
  chapters: [1940.99, 1439.63, 2028.18],
  study: [2564.51, 1811.84, 3161.22],
  status: [3016.51, 2344.74, 3791.73],
  end: [3204.51, 2500.74, 3931.73],
  bottom: [3379, 2660, 4061],
} satisfies Record<string, Trio>;

type Boxes = { d: Box; t: Box; p: Box };

const sorting: { src: string; alt: string; screen: Boxes; text: string; caption: Spots }[] = [
  {
    src: "tutorial-start.jpg",
    alt: "Tutorial with circles A, B, C and D joined by arrows and an empty sorted row",
    screen: { d: [80, 933.16, 624, 496.36], t: [40, 772.57, 336, 267.27], p: [20, 912.4, 350, 278.41] },
    text: "Nothing points at A, so A goes first.",
    caption: { d: [84, 1451.52, 616], t: [43, 1053.84, 330], p: [23, 1202.81, 344] },
  },
  {
    src: "tutorial-almost-done.jpg",
    alt: "Tutorial with A, B and C in the sorted row and only D left",
    screen: { d: [736, 933.16, 624, 496.36], t: [392, 772.57, 336, 267.27], p: [20, 1255.81, 350, 278.41] },
    text: "A, B and C are sorted. D is the last one.",
    caption: { d: [740, 1451.52, 616], t: [395, 1053.84, 330], p: [23, 1546.22, 344] },
  },
];

type PaperNote = {
  title: string;
  text: string;
  plain?: boolean;
  width: number;
  note: Boxes & { r: number };
  tape: Boxes & { r: number };
};

const lessons: PaperNote[] = [
  {
    title: "What topological sort is",
    text: "Putting things in order when some must come first, like socks before shoes.",
    width: 434,
    note: { d: [145.58, 1595, 435.09, 211.19], t: [35.42, 1186, 336.47, 183.63], p: [17.81, 1632, 320.08, 168.22], r: 1.5 },
    tape: { d: [316.04, 1583, 94.43, 29.15], t: [160, 1174, 94.43, 29.15], p: [134, 1620, 94.43, 29.15], r: 2.25 },
  },
  {
    title: "How it teaches",
    text: "Read about it, follow one example, then do one yourself.",
    plain: true,
    width: 394,
    note: { d: [666, 1619.47, 394.01, 178.48], t: [396, 1187.89, 335.49, 155.07], p: [52, 1830.5, 319.23, 143.68], r: -1.4 },
    tape: { d: [816, 1613.57, 94.37, 28.91], t: [517, 1176.52, 94.37, 28.91], p: [165, 1818.93, 94.37, 28.91], r: -2.1 },
  },
];

const chapters: { name: string; src: string; alt: string; number: Spots; label: Spots; screen: Boxes }[] = [
  {
    name: "Introduction",
    src: "introduction.jpg",
    alt: "Introduction page explaining topological sort next to a small diagram",
    number: { d: [80, 2065.99], t: [40, 1526.63], p: [20, 2096.18] },
    label: { d: [114, 2079.99, 371], t: [68, 1536.63, 190.67], p: [44, 2106.18, 326] },
    screen: { d: [80, 2129.99, 405, 322.16], t: [40, 1567.63, 218.67, 173.94], p: [20, 2136.18, 350, 278.41] },
  },
  {
    name: "Tutorial",
    src: "tutorial-start.jpg",
    alt: "Tutorial page with steps on the left and a graph of four circles",
    number: { d: [517, 2065.99], t: [274.67, 1526.63], p: [20, 2442.59] },
    label: { d: [551, 2079.99, 371], t: [302.67, 1536.63, 190.67], p: [44, 2452.59, 326] },
    screen: { d: [517, 2129.99, 405, 322.16], t: [274.67, 1567.63, 218.67, 173.94], p: [20, 2482.59, 350, 278.41] },
  },
  {
    name: "Practice",
    src: "practice.jpg",
    alt: "Practice page with a graph of six circles, one of them already sorted",
    number: { d: [954, 2065.99], t: [509.33, 1526.63], p: [20, 2788.99] },
    label: { d: [988, 2079.99, 371], t: [537.33, 1536.63, 190.67], p: [44, 2798.99, 326] },
    screen: { d: [954, 2129.99, 405, 322.16], t: [509.33, 1567.63, 218.67, 173.94], p: [20, 2828.99, 350, 278.41] },
  },
];

const study: PaperNote[] = [
  {
    title: "Joining",
    text: "Only people who agree to take part are recorded.",
    plain: true,
    width: 394,
    note: { d: [88.83, 2700.51, 393.45, 177.13], t: [40, 1890.57, 335.01, 153.92], p: [22, 3222.4, 318.78, 142.59], r: 1.2 },
    tape: { d: [239.2, 2688.51, 94.25, 28.42], t: [163.28, 1878.57, 94.25, 28.42], p: [137.05, 3210.4, 94.25, 28.42], r: 1.8 },
  },
  {
    title: "Time",
    text: "Each chapter has a 30-minute window, and refreshing doesn't reset it.",
    width: 394,
    note: { d: [525, 2713.71, 393.43, 206.78], t: [392.92, 1909.84, 335, 180.77], p: [49.15, 3398.99, 318.74, 165.49], r: -1 },
    tape: { d: [675, 2706.06, 94.14, 27.94], t: [513.92, 1898.29, 94.14, 27.94], p: [162.15, 3387.3, 94.14, 27.94], r: -1.5 },
  },
  {
    title: "First try",
    text: "Your first attempt is the one that stays on record.",
    plain: true,
    width: 384,
    note: { d: [960, 2685.9, 384.57, 179.54], t: [50, 2126.61, 335.98, 156.21], p: [22, 3598.48, 319.67, 144.77], r: -1.6 },
    tape: { d: [1105, 2680.6, 94.49, 29.39], t: [171, 2115.33, 94.49, 29.39], p: [135, 3586.97, 94.49, 29.39], r: -2.4 },
  },
];

function Notes({ items }: { items: PaperNote[] }) {
  return items.map(({ title, text, plain, width, note, tape }) => (
    <div key={title}>
      <Note title={title} plain={plain} width={width} {...note}>
        <p>{text}</p>
      </Note>
      <Tape {...tape} w={93.5} h={25.5} />
    </div>
  ));
}

export default function TopOrme() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.7% -0.72% -2.1% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.5% -1.39% -1.51% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 365], p: [12, 108, 366, 506] },
      }}
      hero={
        <>
          <Piece
            d={[134, 174, 429.5, 151.11, 0.85]}
            t={[68, 164, 300, 105.55, 0.5937]}
            p={[40, 136, 250, 87.95, 0.4948]}
            r={-2}
            w={500}
            h={160.42}
            className={styles.scrap}
          >
            <h1>
              <Pic src={`${dir}/wordmark.png`} alt="TopORME" x={30} y={30} w={440} h={100.42} priority />
            </h1>
          </Piece>
          <Text
            d={[146, 346, 660]}
            t={[68, 291.55, 330]}
            p={[40, 241.96, 314]}
            size={[32, 30, 28]}
            className="text-paper"
          >
            Learn topological sort by clicking through it.
          </Text>
          <Piece
            d={[870.38, 223.64, 439.34, 232.72, 0.9]}
            t={[410, 214.46, 290, 153.62, 0.5941]}
            p={[45, 400.96, 300, 158.91, 0.6146]}
            r={2}
            w={480}
            h={241.98}
            className={styles.graph}
          >
            <Pic
              src={`${dir}/practice.jpg`}
              alt="Graph of six circles joined by arrows"
              x={-277.9}
              y={-221.26}
              w={780}
              h={620.45}
              priority
            />
          </Piece>
        </>
      }
      tag={{
        text: "Undergraduate thesis, 2026",
        d: [143.82, 410, 274.79, 58.86],
        t: [65.95, 395.55, 274.79, 58.86],
        p: [38.12, 331.96, 241.65, 53.43],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [110, 506],
        t: [60, 457, 648],
        p: [32, 580, 326],
        items: [
          ["Built with", "Next.js, TypeScript, Neon Postgres"],
          ["Made for", "Computer science students"],
          ["Language", "Indonesian"],
        ],
      }}
      introStart={y.sorting}
      introEnd={y.chapters}
      introMedia={0.85}
      intro={
        <>
          <SectionHead title="Sorting four circles" />
          {sorting.map(({ src, alt, screen, text, caption }) => (
            <div key={src}>
              <Screen src={`${dir}/${src}`} alt={alt} w={624} h={496.36} radius={8} {...screen} />
              <Text {...caption} size={[25, 23, 20]}>
                {text}
              </Text>
            </div>
          ))}
          <Notes items={lessons} />
        </>
      }
      next={{ href: "/projects/musidoku", name: "MusiDoku" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section media={0.85} from={y.chapters} to={y.study}>
        <SectionHead title="Three chapters" />
        {chapters.map((chapter, i) => (
          <div key={chapter.name}>
            <Text {...chapter.number} size={[40, 30, 28]} className="text-red">
              {i + 1}
            </Text>
            <Text as="h3" {...chapter.label} size={[20.5, 19.5, 18]}>
              {chapter.name}
            </Text>
            <Screen
              src={`${dir}/${chapter.src}`}
              alt={chapter.alt}
              w={405}
              h={322.16}
              radius={8}
              {...chapter.screen}
            />
          </div>
        ))}
      </Section>

      <Section from={y.study} to={y.status}>
        <SectionHead title="It is also a study" />
        <Notes items={study} />
      </Section>

      <Section from={y.status} to={y.end}>
        <div className={css.gutter}>
          <div className={styles.status}>
            <span aria-hidden className={styles.node}>
              ?
            </span>
            <div>
              <h2>Where it is now</h2>
              <p>Still in progress. The results go here when I have them.</p>
            </div>
          </div>
        </div>
      </Section>
    </CaseStudy>
  );
}

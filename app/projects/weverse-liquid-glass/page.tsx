import type { Metadata } from "next";
import { CaseStudy, Note, Screen, Text } from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import { collage as css, Pic, Piece, Section, SectionHead, Tape } from "@/components/collage/collage";
import type { Box, Trio } from "@/components/collage/collage";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Weverse in Liquid Glass",
  description: "A personal redesign of the Weverse app in Apple's Liquid Glass style.",
};

const dir = "/projects/weverse-liquid-glass";

const y = {
  facts: [695, 548, 776],
  screens: [1578, 1390.62, 1644.18],
  fix: [2450.57, 1928.92, 2595.84],
  end: [2932.57, 2335.92, 3029.84],
  bottom: [3106.32, 2495, 3159],
} satisfies Record<string, Trio>;

const screens: {
  name: string;
  src: string;
  alt: string;
  label: Spots;
  screen: { d: Box; t: Box; p: Box };
}[] = [
  {
    name: "Home",
    src: "home.jpg",
    alt: "Home screen with followed artists, an album live banner and Moments",
    label: { d: [80, 1717], t: [40, 1487.62], p: [20, 1722.18] },
    screen: { d: [80, 1767, 270, 588.08], t: [40, 1518.62, 160, 348.49], p: [20, 1752.18, 167, 363.74] },
  },
  {
    name: "Shop",
    src: "shop.jpg",
    alt: "Shop screen with a large concert banner and a row of artists",
    label: { d: [416.67, 1717], t: [216, 1487.62], p: [203, 1722.18] },
    screen: { d: [416.67, 1767, 270, 588.08], t: [216, 1518.62, 160, 348.49], p: [203, 1752.18, 167, 363.74] },
  },
  {
    name: "Artist page",
    src: "artist-page.jpg",
    alt: "BTS artist page with a purple background and tabs",
    label: { d: [753.33, 1717], t: [392, 1487.62], p: [20, 2153.92] },
    screen: { d: [753.33, 1767, 270, 588.08], t: [392, 1518.62, 160, 348.49], p: [20, 2183.92, 167, 363.74] },
  },
  {
    name: "More",
    src: "more.jpg",
    alt: "More screen with membership, Jelly balance and a list of links",
    label: { d: [1090, 1717], t: [568, 1487.62], p: [203, 2153.92] },
    screen: { d: [1090, 1767, 270, 588.08], t: [568, 1518.62, 160, 348.49], p: [203, 2183.92, 167, 363.74] },
  },
];

const fixes = [
  "Measure the contrast properly.",
  "Weverse Concerts is on the More page twice.",
  "Try it in dark mode.",
];

export default function WeverseLiquidGlass() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.71% -0.72% -2.13% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.46% -1.39% -1.39% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 359], p: [12, 108, 366, 552] },
      }}
      hero={
        <>
          <Piece
            d={[693.35, 188, 429.23, 143.29, 0.85]}
            t={[398, 164, 300, 100.15, 0.5941]}
            p={[40, 136, 250, 83.46, 0.4951]}
            r={-2}
            w={500}
            h={151.22}
            className={css.shadow}
            style={{ background: "var(--color-paper)" }}
          >
            <Pic src="/home/weverse-logo.png" alt="Weverse" x={30} y={30} w={440} h={91.22} priority />
          </Piece>
          <Text
            as="h1"
            d={[704, 350, 620]}
            t={[398, 286.15, 316]}
            p={[40, 237.46, 314]}
            size={[32, 30, 28]}
          >
            Weverse, redesigned in Liquid Glass.
          </Text>
          <Screen
            src={`${dir}/shop.jpg`}
            alt="Bottom bar on the Shop screen, tinted pink by the page behind it"
            w={470}
            h={87.01}
            imageHeight={1023.7}
            offset={-905.97}
            radius={10}
            r={2.5}
            d={[160, 190, 402.35, 91.32, 0.85]}
            t={[64, 179.8, 290, 65.82]}
            p={[55.03, 396.46, 279.94, 63.54]}
          />
          <Screen
            src={`${dir}/more.jpg`}
            alt="Membership card and Jelly balance"
            w={400}
            h={235.23}
            imageHeight={871.23}
            offset={-121.97}
            radius={10}
            r={-2}
            d={[214.23, 280.13, 346.77, 211.7, 0.85]}
            t={[103.08, 244.77, 249.94, 152.58]}
            p={[92.76, 459.17, 241.27, 147.29]}
          />
        </>
      }
      tag={{
        text: "Personal, 2025",
        d: [702, 410, 165.89, 54.11],
        t: [395.95, 390.15, 165.89, 54.11],
        p: [38.12, 327.46, 147.74, 49.33],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [865, 506],
        t: [60, 451, 648],
        p: [32, 626, 326],
        items: [
          ["My part", "All of it"],
          ["Designed", "Home, Shop, DM, Artist, More"],
        ],
      }}
      introStart={y.facts}
      introEnd={y.screens}
      introMedia={0.85}
      intro={
        <>
          <div className={styles.first}>
            <SectionHead title="The glass part" />
          </div>
          <Screen
            src={`${dir}/home.jpg`}
            alt="Bottom bar with Home, Shop, DM, More and search in frosted glass"
            w={760}
            h={165.53}
            imageHeight={1655.34}
            offset={-1448.42}
            radius={14}
            d={[80, 932.71, 640, 139.39, 0.8421]}
            t={[40, 868.07, 688, 149.85]}
            p={[20, 1049.61, 350, 76.23]}
          />
          <Text d={[84, 1094, 632]} t={[43, 1031.92, 682]} p={[23, 1137.84, 344]} size={[25, 23, 20]} className="min-[1200px]:text-balance">
            Everything scrolls behind the bar, and the blur keeps the words readable.
          </Text>
          <Note
            d={[760, 921.54, 404, 160.11]}
            t={[50, 696.85, 335.44, 137.22]}
            p={[22, 890.83, 319.12, 124.78]}
            r={-1.6}
          >
            <p>
              The artist page takes the group&apos;s color, so the glass turns
              purple for BTS.
            </p>
          </Note>
          <Tape
            d={[915, 916.8, 94.49, 29.39]}
            t={[171, 685.57, 94.49, 29.39]}
            p={[135, 879.33, 94.49, 29.39]}
            r={-2.4}
            w={93.5}
            h={25.5}
          />
          <Note
            title="The idea"
            width={420}
            d={[145.58, 1263, 424.28, 179.94]}
            t={[35.42, 1136, 336.47, 183.63]}
            p={[17.81, 1248, 320.08, 168.22]}
            r={1.5}
          >
            <p>
              I wanted to see what Apple&apos;s Liquid Glass does to an app full
              of photos.
            </p>
          </Note>
          <Tape
            d={[311.04, 1251, 94.43, 29.15]}
            t={[160, 1124, 94.43, 29.15]}
            p={[134, 1236, 94.43, 29.15]}
            r={2.25}
            w={93.5}
            h={25.5}
          />
          <Note
            title="What happened"
            plain
            width={394}
            d={[666, 1287.47, 394.01, 178.48]}
            t={[396, 1137.89, 336.18, 183.06]}
            p={[52, 1446.5, 319.23, 143.68]}
            r={-1.4}
          >
            <p>
              It looked pretty but was hard to read, so I added extra blur
              layers.
            </p>
          </Note>
          <Tape
            d={[816, 1281.57, 94.37, 28.91]}
            t={[517, 1126.52, 94.37, 28.91]}
            p={[165, 1434.93, 94.37, 28.91]}
            r={-2.1}
            w={93.5}
            h={25.5}
          />
        </>
      }
      next={{ href: "/projects/okk-ui-2024", name: "OKK UI 2024" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section media={0.85} columns={0.74} from={y.screens} to={y.fix}>
        <SectionHead title="Four of the screens" />
        {screens.map((s) => (
          <div key={s.name}>
            <Text as="h3" {...s.label} size={[20.5, 19.5, 18]}>
              {s.name}
            </Text>
            <Screen src={`${dir}/${s.src}`} alt={s.alt} w={270} h={588.08} {...s.screen} />
          </div>
        ))}
      </Section>

      <Section from={y.fix} to={y.end}>
        <div className={styles.fix}>
          <h2>What I&apos;d fix</h2>
          <ul>
            {fixes.map((fix) => (
              <li key={fix}>{fix}</li>
            ))}
          </ul>
        </div>
        <Text
          d={[80, 2814.62, 900]}
          t={[42, 2249.73, 684]}
          p={[22, 2935.41, 346]}
          size={[18, 18, 17]}
          className="text-muted"
        >
          A personal redesign. Not affiliated with Weverse, HYBE or Apple.
        </Text>
      </Section>
    </CaseStudy>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Text } from "@/components/case-study/case-study";
import {
  Board,
  collage as css,
  cx,
  fs,
  Piece,
  Pic,
  Section,
  Tape,
  TornCard,
} from "@/components/collage/collage";
import type { Placement, Trio } from "@/components/collage/collage";
import { artwork } from "@/components/home/artwork";
import { PageEnd, PageIntro, toProjects } from "@/components/page/page";
import { SiteMenu } from "@/components/site-menu";
import styles from "./this-website.module.css";

export const metadata: Metadata = {
  title: "This website",
  description: "Why invusuke's portfolio looks the way it does, step by step.",
};

const steps: { title: string; body: string; y: Trio; bodyY: Trio }[] = [
  {
    title: "It was an empty template",
    body: "invusuke.me was the Next.js starter page, with nothing of mine on it.",
    y: [333.94, 405.5, 371.1],
    bodyY: [394.94, 459.5, 415.1],
  },
  {
    title: "The first plan looked like AI slop",
    body: "It could have been anyone's portfolio, so I went looking for another way.",
    y: [534.94, 541.5, 508.1],
    bodyY: [646.94, 595.5, 587.1],
  },
  {
    title: "I moved it to Figma",
    body: "I kept rejecting pages when something was fake, untidy, too big or badly cropped.",
    y: [786.94, 705.5, 680.1],
    bodyY: [847.94, 759.5, 724.1],
  },
  {
    title: "Everything had to be real",
    body: "I wanted my actual logos, screens and components, so every project keeps its own colors even if they don't match the site.",
    y: [987.94, 869.5, 841.1],
    bodyY: [1048.94, 923.5, 885.1],
  },
  {
    title: "The unfinished work stayed",
    body: "Old redesigns and failed recruitment tasks are here too, because I'd rather show them.",
    y: [1277.94, 1241.5, 1174.1],
    bodyY: [1338.94, 1295.5, 1218.1],
  },
  {
    title: "Then it was way too long",
    body: "I had put everything on the homepage. Reading it on a phone took 14,507 px of scrolling, so my hobbies, tools and work history got their own pages.",
    y: [1643.94, 1543.5, 1587.1],
    bodyY: [1704.94, 1597.5, 1631.1],
  },
  {
    title: "The last thing to go was the font",
    body: "The small text used to be a clean sans-serif, like on a lot of AI-made sites. Now forms are typewritten, and anything I say is handwritten.",
    y: [2169.94, 2199.5, 2126.1],
    bodyY: [2281.94, 2253.5, 2205.1],
  },
];

const cards: { art: keyof typeof artwork; at: Placement }[] = [
  { art: "cobitter", at: { d: [1171.78, 990.94, 173.77, 200, 0.4857], t: [548.1, 998.5, 156.4, 180, 0.4372], p: [264.9, 1000.1, 104.3, 120, 0.2916], r: 2 } },
  { art: "phoning", at: { d: [784.23, 1280.94, 183.53, 130, 0.9867], t: [86, 1372.9, 148.5, 105.2, 0.7984], p: [30.1, 1309.1, 146.8, 104, 0.7896], r: -2 } },
  { art: "beasiswapadi", at: { d: [1105.97, 1288.94, 196.06, 130, 1.0541], t: [250.5, 1384.2, 148.5, 98.5, 0.7985], p: [208.1, 1317.1, 156.8, 104, 0.8434], r: 1.5 } },
  { art: "vencent", at: { d: [773.63, 1426.94, 204.74, 130, 1.1008], t: [415, 1378.3, 148.5, 94.3, 0.7985], p: [21.6, 1429.1, 163.8, 104, 0.8808], r: -2 } },
  { art: "streamit", at: { d: [1095.97, 1434.94, 216.05, 130, 1.1616], t: [579.5, 1388.8, 148.5, 89.4, 0.7981], p: [203, 1438.9, 167, 100.5, 0.8979], r: 2 } },
];

const small: Trio = [15.5, 15.5, 15.5];
const end: Trio = [2840.57, 2936.5, 2857.1];

export default function ThisWebsite() {
  return (
    <Board>
      <SiteMenu />
      <main>
        <PageIntro
          back={toProjects}
          backY={[96, 84, 68]}
          title="Why it looks like this"
          titleY={[156, 144, 112]}
          size={[42, 36, 32]}
          to={[320, 395, 360]}
        >
          <Text d={[80, 254]} t={[40, 334]} p={[20, 300]} size={[28, 26, 24]}>
            <a href="https://github.com/sdikyarts/invusuke" target="_blank" rel="noopener" className={css.link}>
              See the code
            </a>
          </Text>
          <Piece
            d={[940, 137.44, 403.45, 128.51]}
            t={[46.6, 234, 659.3, 91.5]}
            p={[22.1, 187, 341.9, 99.1]}
            r={-1.8}
            rPhone={1.2}
            className={cx(css.shadow, css.fs, styles.note)}
            style={fs([26, 23, 21])}
          >
            I wanted it to look unpolished but still be structured.
          </Piece>
          <Tape
            d={[1094, 127.16, 97.94, 30.93]}
            t={[330.3, 222, 97.5, 28.9]}
            p={[147.2, 175, 97.6, 29.4]}
            r={-2.7}
            rPhone={1.8}
            w={96.8}
            h={26.4}
          />
        </PageIntro>

        <Section from={[320, 395, 360]} to={[2440, 2550, 2520]} label="How it changed">
          <ol>
            {steps.map(({ title, body, y: [d, t, p], bodyY }, i) => (
              <li key={title}>
                <Text as="span" d={[80, d]} t={[40, t]} p={[20, p]} size={[52, 42, 34]} className="font-bold text-red">
                  {i + 1}
                </Text>
                <Text as="h2" d={[126, d + 2, 474]} t={[86, t + 2, 642]} p={[50, p + 1, 320]} size={[42, 36, 29]}>
                  {title}
                </Text>
                <Text d={[126, bodyY[0], 474]} t={[86, bodyY[1], 642]} p={[50, bodyY[2], 320]} size={[25, 23, 20]}>
                  {body}
                </Text>
              </li>
            ))}
          </ol>

          <div aria-hidden="true">
            <Piece
              d={[720, 1018.76, 202.67, 144.37, 0.4713]}
              t={[86, 1016, 203.3, 144.8, 0.4729]}
              p={[20, 1022.3, 106, 75.5, 0.2466]}
              r={-3.5}
              w={413.6}
              h={281.6}
              className={css.shadow}
            >
              <Pic src="/home/streamrace-paper.svg" w={413.6} h={281.6} />
              <Pic src="/home/stream-race-logo.svg" x={61.6} y={47.52} w={290.4} h={187.44} />
            </Piece>
            <Piece
              d={[938.67, 1038.45, 202.67, 120.99, 0.5558]}
              t={[305.3, 1035.8, 203.3, 121.4, 0.5577]}
              p={[142, 1036.5, 106, 63.3, 0.2906]}
              r={-4}
              w={352}
              h={193.6}
              className={css.shadow}
            >
              <Pic src="/home/sepatubysovan-paper.svg" w={352} h={193.6} />
              <Pic src="/home/sepatubysovan-logo.svg" x={36.08} y={31.68} w={279.84} h={131.12} />
            </Piece>
            {cards.map(({ art, at }) => (
              <Piece key={art} {...at} w={artwork[art].w} h={artwork[art].h}>
                <TornCard art={artwork[art]} />
              </Piece>
            ))}
          </div>

          <Text d={[722, 1649.94, 130, 380]} t={[88, 1703.5, 130, 380]} p={[22, 1749.1, 92, 270]} size={small} className={cx(styles.bar, "bg-[#e3dbc9]")}>
            {""}
          </Text>
          <Text d={[722, 2041.94]} t={[88, 2095.5]} p={[22, 2031.1]} size={small} className={styles.typed}>
            before
          </Text>
          <Text d={[722, 2059.94]} t={[88, 2113.5]} p={[22, 2049.1]} size={[23, 23, 20]}>
            14,507 px
          </Text>
          <Text d={[922, 1649.94, 130, 184.04]} t={[288, 1703.5, 130, 184]} p={[172, 1749.1, 92, 130.8]} size={small} className={cx(styles.bar, "bg-green")}>
            {""}
          </Text>
          <Text d={[922, 1845.98]} t={[288, 1899.5]} p={[172, 1891.9]} size={small} className={styles.typed}>
            after
          </Text>
          <Text d={[922, 1863.98]} t={[288, 1917.5]} p={[172, 1909.9]} size={[23, 23, 20]}>
            about 7,000 px
          </Text>

          <Piece
            d={[717.09, 2181.94, 462.84, 175]}
            t={[83.1, 2337.5, 462.8, 175]}
            p={[20, 2329.1, 350, 167]}
            r={1}
            rPhone={0}
            className={cx(css.shadow, styles.fonts)}
          >
            <p className={cx(styles.typed, css.fs)} style={fs(small)}>
              before
            </p>
            <p className={cx(styles.old, css.fs)} style={fs([20, 20, 20])}>
              Back to all projects
            </p>
            <p className={cx(styles.typed, css.fs)} style={fs(small)}>
              after
            </p>
            <p className={cx("text-green", css.fs)} style={fs([25, 25, 25])}>
              Back to all projects
            </p>
          </Piece>
        </Section>

        <Section from={[2440, 2550, 2520]} to={end} label="What is left">
          <Piece
            d={[78.17, 2464.94, 761.8, 216.62]}
            t={[38.2, 2578.5, 689.7, 207]}
            p={[18.3, 2546.1, 351.7, 203]}
            r={0.5}
            className={cx(css.shadow, styles.list)}
          >
            <h2 className={css.fs} style={fs([36, 32, 28])}>
              Still on my list
            </h2>
            <ul className={css.fs} style={fs([23, 21.5, 19.5])}>
              <li>Replace the photos I don&apos;t own.</li>
              <li>Make screenshots open bigger when you tap them.</li>
            </ul>
          </Piece>
          <Text d={[80, 2761.57]} t={[40, 2865.5]} p={[20, 2799.1, 350]} size={[38, 32, 26]}>
            <Link href="/practice" className={css.link}>
              Next: Practice and half-finished
            </Link>
          </Text>
        </Section>
      </main>
      <PageEnd back={toProjects} y={end} to={[2930, 3024, 2923]} />
    </Board>
  );
}

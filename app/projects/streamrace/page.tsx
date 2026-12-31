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
import styles from "./streamrace.module.css";

export const metadata: Metadata = {
  title: "StreamRace",
  description: "A higher or lower game about Spotify streams, built with Next.js.",
};

const dir = "/projects/streamrace";

const y = {
  round: [807, 731.95, 900.17],
  panel: [2150, 1765, 2458],
  todo: [2448.03, 2074.37, 2806.38],
  end: [2859.03, 2403.37, 3172.38],
  bottom: [3033, 2562, 3301],
} satisfies Record<string, Trio>;

const links: (Spots & { href: string; text: string })[] = [
  {
    href: "https://streamrace.vercel.app",
    text: "Play the game",
    d: [146, 719],
    t: [60, 642],
    p: [32, 829],
  },
  {
    href: "https://github.com/sdikyarts/streamrace",
    text: "See the code",
    d: [355, 719],
    t: [248, 642],
    p: [203, 829],
  },
];

const steps: {
  name: string;
  src: string;
  alt: string;
  w: number;
  h: number;
  radius: number;
  number?: Spots;
  label: Spots;
  screen: { d: Box; t: Box; p: Box };
}[] = [
  {
    name: "Guess",
    src: "guess.jpg",
    alt: "Artist 1 with 1,000,000,000 streams next to artist 2 with higher and lower buttons",
    w: 624,
    h: 350.37,
    radius: 8,
    number: { d: [80, 932], t: [40, 818.95], p: [20, 968.17] },
    label: { d: [114, 946, 590], t: [68, 828.95, 308], p: [44, 978.17, 326] },
    screen: { d: [80, 996, 624, 350.37], t: [40, 859.95, 336, 188.66], p: [20, 1008.17, 350, 196.52] },
  },
  {
    name: "Get it right, keep going",
    src: "right-answer.jpg",
    alt: "Both stream counts shown with a check mark between the two artists",
    w: 624,
    h: 350.37,
    radius: 8,
    number: { d: [736, 932], t: [392, 818.95], p: [20, 1232.69] },
    label: { d: [770, 946, 590], t: [420, 828.95, 308], p: [44, 1242.69, 326] },
    screen: { d: [736, 996, 624, 350.37], t: [392, 859.95, 336, 188.66], p: [20, 1272.69, 350, 196.52] },
  },
  {
    name: "Get it wrong, game over",
    src: "game-over.jpg",
    alt: "Game over screen with the score, the high score and a back to home button",
    w: 624,
    h: 350.48,
    radius: 8,
    number: { d: [80, 1415.37], t: [40, 1087.61], p: [20, 1503.21] },
    label: { d: [114, 1429.37, 590], t: [68, 1097.61, 445.28], p: [44, 1513.21, 326] },
    screen: { d: [80, 1479.37, 624, 350.48], t: [40, 1128.61, 473.28, 265.83], p: [20, 1543.21, 350, 196.58] },
  },
  {
    name: "It fits on a phone too",
    src: "phone.jpg",
    alt: "The same round on a phone, with the two artists stacked",
    w: 262,
    h: 570.66,
    radius: 18.34,
    label: { d: [736, 1429.37, 262], t: [529.28, 1097.61, 198.72], p: [20, 1777.8, 217] },
    screen: { d: [736, 1479.37, 262, 570.66], t: [529.28, 1128.61, 198.72, 432.82], p: [20, 1807.8, 217, 472.64] },
  },
];

const rules = [
  {
    title: "How to play",
    text: "You see one artist and their streams. Is the next artist higher or lower?",
    color: "#7a0f86",
  },
  {
    title: "Two ways to count",
    text: "Lead streams only count songs they lead. All credits counts every song they're on.",
    color: "#c9150f",
  },
];

const todo = [
  'Remove the question mark from the "Back to home" button.',
  "These are the designs. Add screenshots of the live game.",
  "Swap the test photos for ones I'm allowed to use.",
];

export default function StreamRace() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.59% -0.72% -1.78% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.44% -1.39% -1.32% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 429], p: [12, 108, 366, 581] },
      }}
      hero={
        <>
          <Piece
            d={[650, 163, 292.37, 208.27, 0.74]}
            t={[398, 164, 238.65, 170, 0.604]}
            p={[40, 136, 196.53, 140, 0.4974]}
            r={-3.5}
            w={380}
            h={258.72}
            className={css.shadow}
          >
            <Pic src="/home/streamrace-paper.svg" w={380} h={258.72} priority />
            <h1>
              <Pic
                src="/home/stream-race-logo.svg"
                alt="StreamRace"
                x={56.6}
                y={43.66}
                w={266.81}
                h={172.21}
                priority
              />
            </h1>
          </Piece>
          <Text
            d={[664.28, 381, 600]}
            t={[398, 356, 316]}
            p={[40, 294, 314]}
            size={[32, 30, 28]}
            className="text-paper"
          >
            Who has more Spotify streams?
          </Text>
          <Piece
            d={[146, 224.36, 385.46, 233.28, 0.9]}
            t={[64, 235.75, 290, 175.51, 0.6771]}
            p={[45, 453, 300, 181.56, 0.7005]}
            r={2}
            w={420}
            h={244.69}
            className={styles.buttons}
          >
            <Pic
              src={`${dir}/start-screen.jpg`}
              alt="Start screen buttons: start the race, all-credits mode and lead streams mode"
              x={-97.72}
              y={-513.03}
              w={1612}
              h={906.25}
              priority
            />
          </Piece>
        </>
      }
      tag={{
        text: "Personal, 2026",
        d: [662.1, 432, 164.89, 54.07],
        t: [395.95, 460, 164.89, 54.07],
        p: [38.12, 384, 147.74, 49.33],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [730, 506],
        t: [60, 521, 648],
        p: [32, 655, 326],
        items: [
          ["Built with", "Next.js, TypeScript, Drizzle"],
          ["Ways to play", "Lead streams or all credits"],
        ],
      }}
      introStart={[695, 618, 805]}
      introEnd={y.round}
      intro={links.map(({ href, text, ...at }) => (
        <Text key={href} {...at} size={[30, 28, 25]}>
          <a href={href} target="_blank" rel="noopener" className={css.link}>
            {text}
          </a>
        </Text>
      ))}
      next={{ href: "/projects/sepatubysovan", name: "sepatubysovan" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section loosen={60} media={0.85} from={y.round} to={y.panel}>
        <SectionHead title="One round" />
        {steps.map((step, i) => (
          <div key={step.name}>
            {step.number && (
              <Text {...step.number} size={[40, 30, 28]} className="text-red">
                {i + 1}
              </Text>
            )}
            <Text as="h3" {...step.label} size={[20.5, 19.5, 18]}>
              {step.name}
            </Text>
            <Screen
              src={`${dir}/${step.src}`}
              alt={step.alt}
              w={step.w}
              h={step.h}
              radius={step.radius}
              {...step.screen}
            />
          </div>
        ))}
        <Note
          width={314}
          d={[1040, 1500.55, 315.01, 159.73]}
          t={[50, 1589.85, 335.29, 111.53]}
          p={[22, 2305.41, 319.02, 102.97]}
          r={-2}
        >
          <p>It counts all-time streams, not monthly listeners.</p>
        </Note>
        <Tape
          d={[1150, 1494.48, 94.71, 30.36]}
          t={[171, 1578.75, 94.71, 30.36]}
          p={[135, 2294.03, 94.71, 30.36]}
          r={-3}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section from={y.panel} to={y.todo} label="Rules">
        <div className={css.gutter}>
          <div className={styles.panel}>
            {rules.map(({ title, text, color }) => (
              <div key={title} className={styles.side} style={{ background: color }}>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section from={y.todo} to={y.end}>
        <div className={styles.todo}>
          <h2>Still to do</h2>
          <ul>
            {todo.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <Text
          d={[80, 2741.08, 900]}
          t={[42, 2317.18, 684]}
          p={[22, 3098.95, 346]}
          size={[18, 18, 17]}
          className="text-muted"
        >
          Not affiliated with Spotify.
        </Text>
      </Section>
    </CaseStudy>
  );
}

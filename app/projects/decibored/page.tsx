import type { Metadata } from "next";
import { CaseStudy, Note, Picture, Screen, Text } from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import { collage as css, cx, Pic, Piece, Section, SectionHead, Tape } from "@/components/collage/collage";
import type { Box, Trio } from "@/components/collage/collage";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "decibored",
  description: "A plan and design for a website that scores how stimulating a song feels from its audio.",
};

const dir = "/projects/decibored";

// Desktop pictures are smaller than in Figma, so some sections end earlier than the next one starts.
const y = {
  facts: [695, 603, 787],
  test: [1377.47, 1375.87, 1704.01],
  testEnd: [1838, 1881.95, 2195.18],
  look: [1860, 1881.95, 2195.18],
  lookEnd: [2610, 2361.38, 3008.57],
  features: [2666.42, 2361.38, 3008.57],
  left: [3700, 3030, 4195],
  end: [4136.46, 3547.02, 4653.74],
  bottom: [4310, 3706, 4783],
} satisfies Record<string, Trio>;

const rules = [
  "Train it on DEAM, songs that people rated by feeling.",
  "Compare it with a very dumb baseline.",
  "Never test on artists it already trained on.",
  "Ignore popularity and fandoms.",
];

const features: {
  src: string;
  alt: string;
  text: string;
  screen: { d: Box; t: Box; p: Box };
  caption: Spots;
}[] = [
  {
    src: "inspect-a-song.jpg",
    alt: "Song page for Thunderous with a waveform split into eight parts",
    text: "Pick a part of the song and see how hard it hits.",
    screen: { d: [80, 2792.42, 624, 350.53], t: [40, 2445.38, 336, 188.74], p: [20, 3074.57, 350, 196.61] },
    caption: { d: [84, 3164.94, 616], t: [43, 2648.12, 330], p: [23, 3283.18, 344] },
  },
  {
    src: "which-one-is-livelier.jpg",
    alt: "Two songs side by side, asking which one is livelier",
    text: "Guess the livelier song before you see any scores.",
    screen: { d: [736, 2792.42, 624, 350.53], t: [392, 2445.38, 336, 188.74], p: [20, 3360.18, 350, 196.61] },
    caption: { d: [740, 3164.94, 616], t: [395, 2648.12, 330], p: [23, 3568.79, 344] },
  },
  {
    src: "mystery-listening.jpg",
    alt: "Two hidden songs called Mystery A and Mystery B",
    text: "Or listen without knowing who the artist is.",
    screen: { d: [80, 3265.94, 624, 350.53], t: [40, 2743.12, 336, 188.74], p: [20, 3651.79, 350, 196.61] },
    caption: { d: [84, 3638.47, 616], t: [43, 2945.87, 330], p: [23, 3860.4, 344] },
  },
  {
    src: "decictionary.jpg",
    alt: "The decictionary, a list of scores with what each one means",
    text: "Every score has a normal explanation and a technical one.",
    screen: { d: [736, 3265.94, 624, 350.53], t: [392, 2743.12, 336, 188.74], p: [20, 3913.4, 350, 196.61] },
    caption: { d: [740, 3638.47, 616], t: [395, 2945.87, 330], p: [23, 4122.01, 344] },
  },
];

const left = ["Get the data and build the model.", "See if it works.", "Then build the website."];

export default function Decibored() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.73% -0.72% -2.19% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.54% -1.39% -1.61% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 349], p: [12, 108, 366, 476] },
      }}
      hero={
        <>
          <h1>
            <Picture
              src={`${dir}/wordmark.png`}
              alt="decibored"
              priority
              d={[140, 212, 450, 73.69]}
              t={[68, 164, 300, 49.13]}
              p={[40, 136, 250, 40.94]}
            />
          </h1>
          <Text
            d={[146, 312, 600]}
            t={[68, 235.13, 330]}
            p={[40, 194.94, 316]}
            size={[32, 30, 28]}
            className="text-[#1f3d17]"
          >
            Because silence is suspicious.
          </Text>
          <Picture
            src={`${dir}/grasshopper.png`}
            priority
            d={[920, 200, 330, 285.5]}
            t={[410, 158, 290, 250.89]}
            p={[73.63, 319.94, 242.73, 210]}
          />
        </>
      }
      tag={{
        text: "Personal, 2026",
        d: [143.82, 380, 164.89, 54.07],
        t: [65.95, 339.13, 164.89, 54.07],
        p: [38.12, 250.94, 147.74, 49.33],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [110, 506],
        t: [60, 441, 648],
        p: [32, 550, 326],
        items: [
          ["Done", "Research plan, 426 designed screens"],
          ["Not done", "The model"],
          ["Mascot", "One tired grasshopper"],
        ],
      }}
      introStart={y.facts}
      introEnd={y.test}
      intro={
        <>
          <Text d={[940, 719]} t={[60, 627]} p={[32, 811]} size={[30, 28, 25]}>
            <a
              href="https://github.com/sdikyarts/decibored"
              target="_blank"
              rel="noopener"
              className={css.link}
            >
              Read the research plan
            </a>
          </Text>
          <Note
            title="The question"
            width={424}
            d={[85.58, 807, 424.28, 179.94]}
            t={[35.42, 723, 336.47, 183.63]}
            p={[18.44, 890, 319.45, 144.23]}
            r={1.5}
          >
            <p>Can a model tell how stimulating a song feels, just from its audio?</p>
          </Note>
          <Tape
            d={[251.04, 795, 94.43, 29.15]}
            t={[160, 711, 94.43, 29.15]}
            p={[134, 878, 94.43, 29.15]}
            r={2.25}
            w={93.5}
            h={25.5}
          />
          <Note
            title="Why"
            plain
            width={404}
            d={[544, 857.23, 404.77, 209.71]}
            t={[396, 724.89, 336.18, 183.06]}
            p={[52, 1064.5, 319.81, 167.67]}
            r={-1.4}
          >
            <p>
              Calm music isn&apos;t relaxing for everyone. Some people want it
              loud and hard to predict.
            </p>
          </Note>
          <Tape
            d={[699, 851.57, 94.37, 28.91]}
            t={[517, 713.52, 94.37, 28.91]}
            p={[165, 1052.94, 94.37, 28.91]}
            r={-2.1}
            w={93.5}
            h={25.5}
          />
          <Piece
            d={[1010, 813.13, 355.17, 452.24]}
            t={[50, 945.95, 282.73, 360, 0.796]}
            p={[22, 1270.18, 298.44, 380, 0.8403]}
            r={-2}
            w={340}
            h={440.64}
            className={styles.crop}
          >
            <Pic
              src={`${dir}/same-number-normal-words.jpg`}
              alt="The grasshopper saying: It's lively! Same number, normal words."
              x={-901.86}
              y={-221.32}
              w={1263.48}
              h={710.71}
            />
          </Piece>
        </>
      }
      next={{ href: "/projects/streamrace", name: "StreamRace" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section from={y.test} to={y.testEnd}>
        <SectionHead title="How I plan to test it" />
        <div className={styles.rules}>
          <h3>The rules</h3>
          <ul>
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <Note
          width={334}
          d={[900, 1498.95, 333.92, 129.44]}
          t={[386, 1728.09, 334.31, 83.54]}
          p={[52, 2062.54, 318.18, 78.99]}
          r={-2}
        >
          <p>That includes my own fandoms.</p>
        </Note>
        <Tape
          d={[1020, 1493.57, 94.71, 30.36]}
          t={[507, 1716.99, 94.71, 30.36]}
          p={[165, 2051.16, 94.71, 30.36]}
          r={-3}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section media={0.85} from={y.look} to={y.lookEnd}>
        <SectionHead title="What it will look like" />
        <Screen
          src={`${dir}/home-desktop.jpg`}
          alt="Desktop home page with a song to inspect, two songs to compare and things to rank"
          w={798}
          h={448.27}
          radius={8}
          d={[80, 1986, 798, 448.27]}
          t={[40, 1965.95, 520, 292.1]}
          p={[20, 2261.18, 350, 196.61]}
        />
        <Screen
          src={`${dir}/home-phone.jpg`}
          alt="The same home page on a phone"
          w={236}
          h={512.01}
          d={[938, 1986, 236, 512.01]}
          t={[578, 1965.95, 150, 325.43]}
          p={[20, 2483.79, 217, 470.79]}
        />
      </Section>

      <Section media={0.85} from={y.features} to={y.left}>
        <SectionHead title="What you can do in it" />
        {features.map((f) => (
          <div key={f.src}>
            <Screen src={`${dir}/${f.src}`} alt={f.alt} w={624} h={350.53} radius={8} {...f.screen} />
            <Text {...f.caption} size={[25, 23, 20]}>
              {f.text}
            </Text>
          </div>
        ))}
      </Section>

      <Section from={y.left} to={y.end} label="What's left">
        <Piece
          d={[79.33, 3765.47, 762.75, 274.94]}
          t={[37.56, 3063.8, 690.56, 255.19]}
          p={[18.56, 4217.96, 351.56, 227.44]}
          r={0.6}
          rPhone={0.4}
          className={cx(css.shadow, styles.left)}
        >
          <h2>What&apos;s left</h2>
          <ul>
            {left.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Piece>
        <Note
          plain
          width={384}
          d={[928.44, 3785.47, 384.01, 159.55]}
          t={[46.43, 3345.8, 335.44, 137.22]}
          p={[18.76, 4476.96, 319.12, 124.78]}
          r={1.6}
        >
          <p>
            Every score in these screens still says [value], because
            there&apos;s no model yet.
          </p>
        </Note>
        <Tape
          d={[1073.93, 3773.47, 94.49, 29.39]}
          t={[169.93, 3333.8, 94.49, 29.39]}
          p={[133.93, 4464.96, 94.49, 29.39]}
          r={2.4}
          w={93.5}
          h={25.5}
        />
      </Section>
    </CaseStudy>
  );
}

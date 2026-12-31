import type { Metadata } from "next";
import { CaseStudy, Note, Screen, Text } from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import { collage as css, k, Pic, Piece, Section, SectionHead, Tape } from "@/components/collage/collage";
import type { Box, Trio } from "@/components/collage/collage";
import styles from "./musidoku.module.css";

export const metadata: Metadata = {
  title: "MusiDoku",
  description: "A music guessing game on a nine-square grid. The artist roster works, the game is still a design.",
};

const dir = "/projects/musidoku";

const y = {
  built: [807.39, 689.54, 962.61],
  notes: [1940, 1800, 1810],
  game: [2291, 2056.96, 2217.18],
  left: [3133.56, 2536.45, 3731.78],
  end: [3557.55, 2855.45, 4103.78],
  bottom: [3732, 3014, 4233],
} satisfies Record<string, Trio>;

/** How much shorter the desktop roster and puzzle pictures are than in Figma. */
const ROSTER_CUT = 301.6;
const PUZZLE_CUT = 93;

const links: (Spots & { href: string; text: string })[] = [
  {
    href: "https://musidoku.vercel.app/artists",
    text: "See the artist roster",
    d: [146, 719],
    t: [60, 600],
    p: [32, 851],
  },
  {
    href: "https://github.com/sdikyarts/musidoku",
    text: "See the code",
    d: [430, 719],
    t: [318, 600],
    p: [32, 892],
  },
];

const screens: {
  src: string;
  alt: string;
  w: number;
  h: number;
  d: Box;
  t: Box;
  p: Box;
  caption?: Spots & { text: string };
}[] = [
  {
    src: "puzzle.jpg",
    alt: "The puzzle: a three by three grid with a category for every row and column, a give up button and the score",
    w: 476,
    h: 527.33,
    d: [80, 2417, 476, 527.33],
    t: [40, 2140.96, 301.11, 333.59],
    p: [20, 2327.18, 350, 387.75],
  },
  {
    src: "pick-an-artist.jpg",
    alt: "Pick an artist for this cell: a search field above a list of artists",
    w: 330,
    h: 412,
    d: [586, 2417, 330, 412],
    t: [357.12, 2140.96, 177.44, 221.54],
    p: [20, 2740.93, 350, 436.97],
    caption: {
      text: "Search for an artist.",
      d: [590, 2851, 322],
      t: [360.12, 2376.49, 171.44],
      p: [23, 3189.9, 344],
    },
  },
  {
    src: "answer-distributions.jpg",
    alt: "Answer distributions: how many players picked each artist",
    w: 330,
    h: 381.58,
    d: [946, 2417, 330, 381.58],
    t: [550.56, 2140.96, 177.44, 205.18],
    p: [20, 3242.9, 350, 404.71],
    caption: {
      text: "See what everyone else picked.",
      d: [950, 2820.58, 340],
      t: [553.56, 2360.13, 171.44],
      p: [23, 3659.61, 344],
    },
  },
];

const left = [
  "Build the actual game. The home page is still empty.",
  'Write real categories instead of "Dummy Category".',
  "Swap the Pokemon for the artists.",
];

export default function MusiDoku() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.66% -0.72% -1.98% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.47% -1.39% -1.41% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 387], p: [12, 108, 366, 541] },
      }}
      hero={
        <>
          <h1>
            <Piece
              d={[575, 192, 445.71, 129.22, 0.85]}
              t={[398, 164, 300, 86.98, 0.5721]}
              p={[40, 136, 250, 72.48, 0.4768]}
              r={-2}
              w={520}
              h={133.96}
              className={css.shadow}
              style={{ background: "var(--color-paper)" }}
            >
              <Pic src={`${dir}/musidoku-logo.png`} alt="MusiDoku" priority x={30} y={30} w={460} h={73.96} />
            </Piece>
          </h1>
          <Text d={[589, 343, 620]} t={[398, 272.98, 316]} p={[40, 226.48, 314]} size={[32, 27, 28]}>
            Nine squares to fill, and nine guesses.
          </Text>
          <Piece
            d={[150, 178, 314.4, 313.82, 0.8]}
            t={[64, 158, 290, 289.46, 0.7379]}
            p={[89.8, 385.48, 210.39, 210, 0.5353]}
            r={2}
            w={380}
            h={379.24}
            className="overflow-hidden border border-[#cfc9bf] bg-white"
            style={{ borderRadius: k(6), boxShadow: `0 ${k(2.55)} ${k(5.1)} #1a120838` }}
          >
            <Pic
              src={`${dir}/puzzle-completed.jpg`}
              alt="Puzzle completed screen with a picture, the finishing time and a share button"
              priority
              x={-1}
              y={-1}
              w={380}
              h={379.24}
            />
          </Piece>
        </>
      }
      tag={{
        text: "Personal, 2025",
        d: [587, 405, 165.89, 54.11],
        t: [395.95, 376.98, 165.89, 54.11],
        p: [38.12, 316.48, 147.74, 49.33],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [702, 506],
        t: [60, 479, 648],
        p: [32, 615, 326],
        items: [
          ["Built with", "Next.js, Drizzle, Vitest"],
          ["Works", "The artist roster"],
          ["Doesn't work", "The game"],
        ],
      }}
      introStart={[695, 576, 827]}
      introEnd={y.built}
      intro={links.map(({ href, text, ...at }) => (
        <Text key={href} {...at} size={[30, 28, 25]}>
          <a href={href} target="_blank" rel="noopener" className={css.link}>
            {text}
          </a>
        </Text>
      ))}
      next={{ href: "/projects/sibangku", name: "SIBANGKU" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section loosen={60} media={0.85} from={y.built} to={[y.notes[0] - ROSTER_CUT, y.notes[1], y.notes[2]]}>
        <SectionHead title="The part I built" />
        <Screen
          src={`${dir}/artists-roster.jpg`}
          alt="MusiDoku Artists Roster: a search field, sort and filter buttons, and a grid of artist cards"
          w={700}
          h={715.1}
          imageHeight={748.8}
          offset={-33.69}
          radius={8}
          d={[80, 933.39, 525, 536.33, 0.75]}
          t={[40, 773.54, 688, 702.84]}
          p={[20, 1028.61, 350, 357.55]}
        />
        <Text
          d={[84, 1832.56 - ROSTER_CUT, 692]}
          t={[43, 1490.39, 682]}
          p={[23, 1398.16, 344]}
          size={[25, 23, 20]}
        >
          Every artist you can pick, with search, sort and filters.
        </Text>
        <Note
          width={350}
          d={[695, 951.18, 353.9, 130.14]}
          t={[40, 1549.8, 335.29, 111.53]}
          p={[22, 1474.14, 319.02, 102.97]}
          r={-2}
        >
          <p>The Pokemon are placeholders for the artist photos.</p>
        </Note>
        <Tape
          d={[825, 946.5, 94.71, 30.36]}
          t={[161, 1538.7, 94.71, 30.36]}
          p={[135, 1462.76, 94.71, 30.36]}
          r={-3}
          w={93.5}
          h={25.5}
        />
        <Note
          title="Side quest"
          plain
          width={350}
          d={[693.63, 1213.39, 354.78, 208.49]}
          t={[391.72, 1571.39, 336.18, 183.06]}
          p={[48.09, 1615.11, 319.81, 167.67]}
          r={1.4}
        >
          <p>I wrote a slow artist search on purpose, then a faster one, and load-tested both.</p>
        </Note>
        <Tape
          d={[824.07, 1201.39, 94.37, 28.91]}
          t={[516.07, 1559.39, 94.37, 28.91]}
          p={[164.07, 1603.11, 94.37, 28.91]}
          r={2.1}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section from={y.notes} to={y.game} label="How to play">
        <Note
          title="How to play"
          d={[145.58, 1976, 404.29, 179.41]}
          t={[36.15, 1830, 335.73, 155.64]}
          p={[18.44, 1845, 319.45, 144.23]}
          r={1.5}
        >
          <p>Find an artist who fits both the row and the column.</p>
        </Note>
        <Tape
          d={[301.04, 1964, 94.43, 29.15]}
          t={[160, 1818, 94.43, 29.15]}
          p={[134, 1833, 94.43, 29.15]}
          r={2.25}
          w={93.5}
          h={25.5}
        />
        <Note
          title="Uniqueness"
          plain
          width={380}
          d={[600, 2000.72, 384.02, 178.23]}
          t={[396, 1831.89, 335.49, 155.07]}
          p={[52, 2019.5, 319.23, 143.68]}
          r={-1.4}
        >
          <p>It also tracks how unusual your picks are.</p>
        </Note>
        <Tape
          d={[745, 1994.57, 94.37, 28.91]}
          t={[517, 1820.52, 94.37, 28.91]}
          p={[165, 2007.94, 94.37, 28.91]}
          r={-2.1}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section media={0.85} from={y.game} to={[y.left[0] - PUZZLE_CUT, y.left[1], y.left[2]]}>
        <SectionHead title="The game is only a design so far" />
        {screens.map(({ src, caption, ...screen }) => (
          <div key={src}>
            <Screen src={`${dir}/${src}`} radius={8} {...screen} />
            {caption && (
              <Text d={caption.d} t={caption.t} p={caption.p} size={[25, 23, 20]}>
                {caption.text}
              </Text>
            )}
          </div>
        ))}
      </Section>

      <Section from={y.left} to={y.end}>
        <SectionHead title="What's left" />
        <ul className={styles.squares}>
          {left.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </Section>
    </CaseStudy>
  );
}

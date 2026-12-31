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
  Stamp,
  Tape,
} from "@/components/collage/collage";
import { Waveform } from "@/components/waveform";
import { sections } from "./sections";
import hero from "./hero.module.css";

export function Hero() {
  return (
    <Section {...sections.hero} label="Introduction">
      <Piece
        d={[56, 100, 685, 486, 1.18]}
        t={[62, 101, 638, 453, 1.1]}
        p={[28, 91, 356.21, 479.84]}
        r={-1.5}
        className={cx(css.shadow, hero.intro)}
      >
        <p className={hero.hi}>
          Hi, I’m <span className="text-red">invusuke</span>
        </p>
        <h1 className={hero.title}>
          I design websites, then I have to build them.
        </h1>
        <p className={hero.bio}>
          I&apos;m a computer science student. I&apos;ve made a Spotify streams
          guessing game and a shoe store whose checkout never charges anyone.
          Now I&apos;m working on decibored, which will try to predict how
          stimulating a song feels.
        </p>
        <p className={hero.links}>
          <a href="#projects" className={css.link}>
            See what I’ve made
          </a>
          <a href="#who" className={css.link} style={{ color: "var(--color-red)" }}>
            Who’s invusuke?
          </a>
        </p>
      </Piece>
      <Tape
        d={[316, 84.7, 132, 46.6, 1.18]}
        t={[310, 88, 123, 43.5, 1.1]}
        p={[150, 77.85, 95.37, 33.55, 0.85]}
        r={-5}
        w={110}
        h={30}
      />

      <Group>
        <Piece
          d={[815, 110, 528, 298, 0.7]}
          t={[80, 600, 565, 319, 0.75]}
          p={[16, 604.83, 358, 288]}
          r={2}
          rPhone={0}
          lift
          className={hero.decibored}
        >
          <span className={css.notOnPhone}>
            <Pic src="/home/decibored-paper.svg" priority w={740} h={400} />
          </span>
          <span className={css.onlyPhone}>
            <Pic src="/home/decibored-phone-paper.svg" priority x={-5.1} y={-2.55} w={368.2} h={298.2} />
          </span>
          <h2 className={hero.name}>decibored</h2>
          <p className={hero.tagline}>Because silence is suspicious.</p>
          <p className={hero.pitch}>
            I want to see if a model can predict how stimulating a song feels
            from its audio.
          </p>
          <Link
            href="/projects/decibored"
            aria-label="Look inside decibored"
            className={cx(css.link, hero.look)}
          >
            Look inside
          </Link>
        </Piece>
        <Tape
          d={[819, 106.5, 71.3, 67.1, 0.7]}
          t={[84.4, 596, 76.4, 72, 0.75]}
          r={-42}
          w={110}
          h={30}
        />
        <Tape
          d={[1276.4, 125.5, 73.6, 64, 0.7]}
          t={[574.3, 616.6, 79, 68.5, 0.75]}
          r={38}
          w={110}
          h={30}
        />
        <Stamp
          d={[853.6, 374.6, 131.8, 42]}
          t={[126, 885, 131.8, 42]}
          p={[205, 858.51, 161.03, 51.26]}
          r={-3}
          size={[18, 18, 22]}
        >
          Personal, 2026
        </Stamp>
      </Group>

      <Waveform
        size={[17, 16, 15]}
        strip={{
          d: [800, 440, 563.4, 139.3, 0.62],
          t: [200, 950, 545, 135, 0.6],
          p: [7.85, 953.08, 381.65, 94.34, 0.42],
        }}
        cricket={{
          d: [1095, 416, 189.1, 155, 0.62],
          t: [485.5, 926.8, 183, 150, 0.6],
          p: [207.71, 936.83, 128.1, 105, 0.42],
        }}
      />

      <Piece
        d={[760, 545, 273.4, 169.3, 0.85]}
        t={[40, 1060, 321.66, 199.19]}
        p={[21.58, 1055.71, 321.66, 199.19]}
        r={4}
        w={310}
        className={cx(css.shadow, "bg-paper")}
        style={{ padding: k(24) }}
      >
        <p className={cx(css.fs, "text-red")} style={{ ...fs([19, 22, 22]), lineHeight: 1.25 }}>
          status
        </p>
        <p className={css.fs} style={{ ...fs([24, 28, 28]), lineHeight: 1.15, marginTop: k(6) }}>
          The research plan and screens are done. The model isn&apos;t.
        </p>
      </Piece>
      <Tape
        d={[861, 539.5, 69.2, 29, 0.85]}
        t={[159, 1053.6, 81.46, 34.15]}
        p={[144, 1041.53, 81.46, 34.15]}
        r={-3}
        w={80}
        h={30}
      />
    </Section>
  );
}

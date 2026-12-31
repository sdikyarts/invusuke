import Link from "next/link";
import {
  collage as css,
  cx,
  Group,
  Piece,
  place,
  Section,
  SectionHead,
  Tape,
  TornCard,
} from "@/components/collage/collage";
import type { Box, Placement, Vars } from "@/components/collage/collage";
import { artwork } from "./artwork";
import { sections } from "./sections";

type Study = {
  slug: string;
  name: string;
  body: string;
  meta: string;
  art: keyof typeof artwork;
  card: Placement;
  tape?: Placement & { w: number; h: number };
  label: {
    d: Box;
    t: Box;
    /** Caption position on phones: [left, top]. */
    p: [number, number];
    r: number;
    /** Text sizes: [desktop, tablet]. */
    nameSize: [number, number];
    bodySize: [number, number];
    sticky?: boolean;
  };
};

const studies: Study[] = [
  {
    slug: "halo-kalahari",
    name: "Halo Kalahari",
    body: "Students ask, campus staff answer. We interviewed 12 people.",
    meta: "UI/UX internship, Qbit, 2025",
    art: "halo",
    card: {
      d: [60, 2214.44, 429.65, 252.57],
      t: [40, 3062.83, 323.71, 190.29, 0.7534],
      p: [20, 4047.79, 166, 97.58, 0.3864],
      r: -2,
    },
    tape: { d: [234.24, 2212, 73.14, 27.75], t: [171.28, 3060.99, 55.11, 20.91, 0.7534], r: -6, w: 71.4, h: 20.4 },
    label: {
      d: [244.1, 2448.29, 254.7, 141.95],
      t: [178.73, 3239.02, 211.75, 118.72, 0.7534],
      p: [23, 4153.37],
      r: 2,
      nameSize: [21, 16],
      bodySize: [18, 16],
    },
  },
  {
    slug: "weverse-liquid-glass",
    name: "Weverse in Liquid Glass",
    body: "It looked pretty but was hard to read, so I added extra blur layers.",
    meta: "Personal, 2025",
    art: "weverse",
    card: {
      d: [508, 2213.97, 429.94, 285.11],
      t: [398, 3080.47, 323.59, 214.58, 0.7526],
      p: [204, 4035.29, 166, 110.08, 0.3861],
      r: 1.8,
    },
    tape: { d: [690.79, 2212, 72.65, 25.33], t: [535.57, 3078.99, 54.68, 19.07, 0.7526], r: 4, w: 71.4, h: 20.4 },
    label: {
      d: [690.83, 2471.31, 256.83, 146.21],
      t: [535.6, 3274.16, 193.89, 121.22, 0.7526],
      p: [207, 4153.37],
      r: -3,
      nameSize: [21, 16],
      bodySize: [18, 16],
    },
  },
  {
    slug: "okk-ui-2024",
    name: "OKK UI 2024",
    body: "The website for Universitas Indonesia's new student orientation. I was a UI/UX designer for the event.",
    meta: "Event team, 2024",
    art: "okk",
    card: {
      d: [958, 2214.46, 428.75, 289.74],
      t: [40, 3415.49, 309.37, 209.06, 0.7215],
      p: [20, 4314.23, 166, 112.18, 0.3872],
      r: -1.5,
    },
    tape: { d: [1132.65, 2212, 72.37, 24.11], t: [166.02, 3413.71, 52.22, 17.4, 0.7215], r: -3, w: 71.4, h: 20.4 },
    label: {
      d: [1150, 2457, 265.35, 201.12],
      t: [178.59, 3590.49, 191.76, 153.6, 0.7215],
      p: [23, 4434.41],
      r: 2,
      nameSize: [23.04, 16.62],
      bodySize: [20, 16],
      sticky: true,
    },
  },
  {
    slug: "stuntguard",
    name: "StuntGuard",
    body: "Tracks a child's growth to help spot stunting early.",
    meta: "HCI course, 2024",
    art: "stuntguard",
    card: {
      d: [72, 2652.95, 386.34, 409.71],
      t: [398.22, 3431.37, 329.78, 349.72, 0.8536],
      p: [204, 4250.37, 166, 176.04, 0.4297],
      r: 1.5,
    },
    label: {
      d: [71.74, 3030.45, 255.63, 123.24],
      t: [398, 3753.6, 218.3, 107.11, 0.8536],
      p: [207, 4434.41],
      r: -3,
      nameSize: [21, 17.93],
      bodySize: [18, 16],
    },
  },
  {
    slug: "qbook",
    name: "QBook for Ismaya+",
    body: "Booking, rescheduling and refunds for restaurants.",
    meta: "UI/UX internship, Qbit, 2025",
    art: "qbook",
    card: {
      d: [535, 2652.45, 362.35, 409.08],
      t: [40, 3785.09, 330, 372.56, 0.9107],
      p: [20, 4511.07, 166, 187.41, 0.4581],
      r: -1.5,
    },
    tape: { d: [668.33, 2646.95, 85.47, 29.8], t: [161.43, 3780.09, 77.84, 27.14, 0.9107], r: -4, w: 84, h: 24 },
    label: {
      d: [623.45, 3035.53, 253.9, 118.97],
      t: [120.54, 4133.98, 231.25, 108.83, 0.9107],
      p: [23, 4706.47],
      r: 2,
      nameSize: [21, 19.13],
      bodySize: [18, 16.39],
    },
  },
  {
    slug: "cobitter",
    name: "Cobitter",
    body: "Practice IT audits on example cases.",
    meta: "CAI course, 2026",
    art: "cobitter",
    card: {
      d: [985, 2647.91, 357.75, 411.76],
      t: [398, 3924.33, 330, 379.82, 0.9224],
      p: [204, 4507.41, 166, 191.06, 0.464],
      r: 2,
    },
    tape: { d: [1000.16, 2617.95, 79.78, 72.38], t: [411.98, 3896.7, 73.59, 66.77, 0.9224], r: -40, w: 84, h: 24 },
    label: {
      d: [1086.44, 3034.43, 255.63, 123.24],
      t: [491.57, 4280.87, 235.77, 113.05, 0.9224],
      p: [207, 4706.47],
      r: -3,
      nameSize: [21, 19.37],
      bodySize: [18, 16.6],
    },
  },
];

function Label({ study }: { study: Study }) {
  const { label } = study;
  const style: Vars = {
    ...place({ d: label.d, t: label.t, p: [...label.p, 0, 0], r: label.r }),
    "--name-d": label.nameSize[0],
    "--name-t": label.nameSize[1],
    "--body-d": label.bodySize[0],
    "--body-t": label.bodySize[1],
    "--body-w": label.sticky ? 207.36 : 225,
  };
  return (
    <div data-reveal className={cx(css.label, label.sticky && css.labelSticky)} style={style}>
      <h3 className={css.labelName}>
        <Link href={`/projects/${study.slug}`} className={css.link}>
          {study.name}
        </Link>
      </h3>
      <p className={css.labelBody}>{study.body}</p>
      {/* The OKK sticky note only carries its date on phones. */}
      <p className={cx(css.labelMeta, label.sticky && css.onlyPhone)}>{study.meta}</p>
      <span aria-hidden="true" className={cx(css.link, css.peek, css.labelMeta)} style={{ color: "var(--color-green)" }}>
        Look inside
      </span>
    </div>
  );
}

export function CaseStudies() {
  return (
    <Section id="ui-ux" {...sections.caseStudies} media={0.9} columns={1}>
      <SectionHead title="UI/UX case studies" />
      {studies.map((s) => (
        <Group key={s.slug}>
          <Piece {...s.card} w={artwork[s.art].w} h={artwork[s.art].h} lift className={css.media}>
            {/* The name below is the real link. This one just makes the paper clickable. */}
            <Link href={`/projects/${s.slug}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
              <TornCard art={artwork[s.art]} />
            </Link>
          </Piece>
          {s.tape && <Tape {...s.tape} />}
          <Label study={s} />
        </Group>
      ))}
    </Section>
  );
}

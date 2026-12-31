import Link from "next/link";
import {
  collage as css,
  cx,
  Group,
  Piece,
  Section,
  SectionHead,
  TornCard,
} from "@/components/collage/collage";
import type { Placement } from "@/components/collage/collage";
import { artwork } from "./artwork";
import { sections } from "./sections";

const pieces: { name: string; art: keyof typeof artwork; at: Placement }[] = [
  {
    name: "Phoning redesign",
    art: "phoning",
    at: { d: [80, 3389.08, 186, 131.75], t: [40, 4549.01, 172, 121.83, 0.9247], p: [20, 4961.04, 165, 116.87, 0.8871], r: -2 },
  },
  {
    name: "FANS redesign",
    art: "fans",
    at: { d: [262.33, 3400.76, 186, 128.38], t: [212, 4560.57, 172, 118.72, 0.9247], p: [205, 4972.53, 165, 113.89, 0.8871], r: 2.5 },
  },
  {
    name: "Beasiswapadi",
    art: "beasiswapadi",
    at: { d: [444.67, 3393.29, 186, 123.33], t: [384, 4552.9, 172, 114.05, 0.9247], p: [20, 5090.78, 165, 109.41, 0.8871], r: 1.5 },
  },
  {
    name: "Kohji homepage",
    art: "kohji",
    at: { d: [627, 3402.84, 186, 124.24], t: [556, 4562.48, 172, 114.89, 0.9247], p: [205, 5100.37, 165, 110.21, 0.8871], r: 2 },
  },
  {
    name: "MailFlow",
    art: "mailflow",
    at: { d: [809.33, 3404.77, 186, 100.38], t: [126, 4699.52, 172, 92.82, 0.9247], p: [20, 5226.96, 165, 89.04, 0.8871], r: 1.5 },
  },
  {
    name: "Vencent",
    art: "vencent",
    at: { d: [991.67, 3405.9, 186, 118.1], t: [298, 4701.32, 172, 109.21, 0.9247], p: [205, 5229.09, 165, 104.77, 0.8871], r: -2 },
  },
  {
    name: "Streaming landing page",
    art: "streamit",
    at: { d: [1174, 3399, 186, 111.92], t: [470, 4694.18, 172, 103.49, 0.9247], p: [112.5, 5347.84, 165, 99.28, 0.8871], r: 2 },
  },
];

export function Practice() {
  return (
    <Section id="practice" {...sections.practice} media={0.92} columns={1}>
      <SectionHead title="Practice and half-finished">
        <Link href="/practice" className={cx(css.link, css.sectionLink)}>
          See all seven
        </Link>
      </SectionHead>
      {pieces.map(({ name, art, at }) => (
        <Group key={name}>
          <Piece {...at} w={artwork[art].w} h={artwork[art].h} lift className={css.media}>
            <Link href="/practice" aria-label={name} className="absolute inset-0">
              <TornCard art={artwork[art]} />
            </Link>
          </Piece>
        </Group>
      ))}
    </Section>
  );
}

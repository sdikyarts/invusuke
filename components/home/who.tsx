import Link from "next/link";
import {
  collage as css,
  cx,
  Piece,
  Section,
  SectionHead,
  Tape,
} from "@/components/collage/collage";
import { sections } from "./sections";
import card from "./who.module.css";

const details = [
  ["NAME", "nice try"],
  ["STUDIES", "Computer Science"],
  ["MAKES", "Software, websites, interfaces"],
  ["CURRENTLY", 'Trying to teach a computer what "stimulating" sounds like'],
];

export function Who() {
  return (
    <Section id="who" {...sections.who}>
      <SectionHead title="Who's invusuke?">
        <Link href="/about" className={cx(css.link, css.sectionLink)}>
          More about me
        </Link>
      </SectionHead>
      <Piece
        d={[76, 3708.95, 576.92, 366.85]}
        t={[42, 4969.89, 576.92, 366.85]}
        p={[22, 5598.15, 357.09, 411.5]}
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
      <Piece
        d={[748, 3794, 597, 197]}
        t={[348.69, 5320.75, 373.31, 202.77]}
        p={[28.16, 6035.67, 337.84, 201.22]}
        r={2.5}
        className={cx(css.shadow, card.learning)}
      >
        Right now I&apos;m trying to learn how to read a spectrogram, and phase
        keeps confusing me.
      </Piece>
      <Tape
        d={[999, 3817, 95.05, 31.96]}
        t={[492.6, 5304.23, 95.05, 31.96]}
        p={[154.31, 6019.15, 95.05, 31.96]}
        r={-4}
        w={93.5}
        h={25.5}
      />
    </Section>
  );
}


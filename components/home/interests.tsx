import Link from "next/link";
import {
  collage as css,
  cx,
  fs,
  k,
  Piece,
  Pic,
  Section,
  SectionHead,
} from "@/components/collage/collage";
import { sections } from "./sections";

const external = { target: "_blank", rel: "noopener" } as const;

export function Interests() {
  const digit = { fontSize: k(69), lineHeight: 1.12 };
  return (
    <Section id="interests" {...sections.interests}>
      <SectionHead title="When I'm not building things">
        <Link href="/interests" className={cx(css.link, css.sectionLink)}>
          See all of it
        </Link>
      </SectionHead>

      <Piece
        d={[86, 4250.68, 212, 212]}
        t={[40, 5689.03, 150, 150, 0.7075]}
        p={[22, 6431.41, 150, 150, 0.7075]}
        w={212}
        h={212}
      >
        <a href="https://open.spotify.com/artist/2dIgFjalVxs4ThymZ67YCE" {...external}>
          <Pic src="/home/picture-stray-kids-artist.png" alt="Stray Kids on Spotify" w={212} h={212} style={{ borderRadius: k(6.28) }} />
        </a>
        <a
          href="https://en.wikipedia.org/wiki/Stray_Kids"
          {...external}
          className={cx(css.shadow, "absolute")}
          style={{
            left: k(18.85),
            top: k(164.51),
            width: k(199.37),
            height: k(121.36),
            rotate: "3deg",
          }}
        >
          <Pic src="/home/stray-kids-paper-edge.svg" w={199.37} h={121.36} />
          <Pic src="/home/stray-kids-paper.svg" x={4.33} y={4.33} w={190.71} h={112.69} />
          <Pic src="/home/stray-kids-logo.png" alt="Stray Kids on Wikipedia" x={18.42} y={9.89} w={162.53} h={101.58} />
        </a>
      </Piece>

      <Piece
        d={[372, 4257.82, 280, 255.64]}
        t={[216, 5703.26, 178, 162.51, 0.6357]}
        p={[188, 6443.81, 182, 166.17, 0.65]}
        r={-1.8}
        w={272.37}
        h={247.21}
        className={cx(css.shadow, "bg-paper")}
      >
        <a href="https://en.wikipedia.org/wiki/Max_Verstappen" {...external}>
          <Pic src="/home/photo-max-verstappen.png" alt="Max Verstappen holding up a trophy" x={8.88} y={8.88} w={254.61} h={203.54} />
        </a>
        <a
          href="https://en.wikipedia.org/wiki/Formula_One"
          {...external}
          className={cx(css.shadow, "absolute")}
          style={{
            left: k(4.14),
            top: k(181.78),
            width: k(181.19),
            height: k(84.55),
            rotate: "2deg",
          }}
        >
          <Pic src="/home/f1-paper-edge.svg" w={181.19} h={84.55} />
          <Pic src="/home/f1-paper.svg" x={4.02} y={4.02} w={173.14} h={76.5} />
          <Pic src="/home/f1-logo.png" alt="Formula One" x={25.16} y={25.92} w={130.86} h={32.71} />
        </a>
      </Piece>

      <Piece
        d={[726, 4306.39, 390, 163.5]}
        t={[556, 5749.59, 172, 83.9, 0.441]}
        p={[164, 6683.26, 206, 96.3, 0.5282]}
        w={390}
        className={cx(css.shadow, "flex flex-col items-center bg-ink text-paper")}
        style={{ padding: `${k(9)} ${k(10.5)} ${k(10.5)}`, gap: k(7.5), borderRadius: k(9) }}
      >
        <p className={css.fs} style={{ ...fs([17, 17, 17]), lineHeight: 1.22 }}>
          Full time
        </p>
        <div
          className="flex w-full items-center justify-between bg-[#2a2521] font-receipt font-bold"
          style={{ padding: `${k(12)} ${k(16.5)}`, borderRadius: k(4.5) }}
        >
          <a
            href="https://en.wikipedia.org/wiki/Real_Madrid_CF"
            {...external}
            className="relative"
            style={{ width: k(68.04), height: k(91.5) }}
          >
            <Pic src="/home/real-madrid-crest.png" alt="Real Madrid" w={68.04} h={91.5} />
          </a>
          <span style={digit}>1</span>
          <span className={cx(css.fs, "text-[#8c939b]")} style={{ ...fs([42, 21, 25.5]), lineHeight: 1.12 }}>
            -
          </span>
          <span style={digit}>1</span>
          <a
            href="https://en.wikipedia.org/wiki/FC_Barcelona"
            {...external}
            className="relative"
            style={{ width: k(82.77), height: k(84) }}
          >
            <Pic src="/home/fc-barcelona-crest.png" alt="FC Barcelona" w={82.77} h={84} />
          </a>
        </div>
      </Piece>

      <Piece
        d={[1190, 4267.14, 158, 237]}
        t={[424, 5700.51, 112, 168, 0.7089]}
        p={[38, 6633.39, 122, 183, 0.7722]}
        w={158}
        h={237}
        style={{ borderRadius: k(4.21), boxShadow: `0 ${k(3.16)} ${k(6.32)} #1a120838` }}
      >
        <a href="https://en.wikipedia.org/wiki/Dandadan" {...external}>
          <Pic src="/home/poster-dan-da-dan.png" alt="DAN DA DAN poster" w={158} h={237} style={{ borderRadius: k(4.21) }} />
        </a>
      </Piece>
    </Section>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Text } from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import {
  Board,
  collage as css,
  cx,
  fs,
  k,
  Piece,
  Pic,
  Section,
} from "@/components/collage/collage";
import type { Placement, Trio } from "@/components/collage/collage";
import { MusicCard } from "@/components/music/music-card";
import { PageEnd, PageIntro } from "@/components/page/page";
import { SiteMenu } from "@/components/site-menu";
import styles from "./interests.module.css";

export const metadata: Metadata = {
  title: "When I'm not building things",
  description: "Music, Formula 1, MotoGP, football, anime and manga.",
};

const external = { target: "_blank", rel: "noopener" } as const;
const wiki = (page: string) => `https://en.wikipedia.org/wiki/${page}`;

const start: Trio = [245, 218, 223];
const end: Trio = [1770.29, 2685.2, 4143];

/** A torn logo overlapping the bottom of a photo print. */
function Scrap({
  href,
  name,
  src,
  box: [x, y, w, h],
  border,
  logo,
}: {
  href: string;
  name: string;
  src: { edge: string; paper: string; logo: string };
  box: [number, number, number, number];
  border: number;
  logo: [number, number, number, number];
}) {
  return (
    <a
      href={href}
      {...external}
      className={cx(css.shadow, "absolute")}
      style={{
        left: k(x),
        top: k(y),
        width: k(w),
        height: k(h),
        rotate: "2deg",
      }}
    >
      <Pic src={src.edge} w={w} h={h} />
      <Pic src={src.paper} x={border} y={border} w={w - 2 * border} h={h - 2 * border} />
      <Pic src={src.logo} alt={name} x={logo[0]} y={logo[1]} w={logo[2]} h={logo[3]} />
    </a>
  );
}

function PitBoard({
  title,
  color,
  driver,
  lines,
  ...at
}: Placement & {
  title: string;
  color: string;
  driver: { name: string; href: string };
  lines: [string, string];
}) {
  return (
    <Piece {...at} w={167.04} h={224.64}>
      <span className={styles.handle} />
      <div className={cx(css.shadow, styles.board)}>
        <p className={styles.boardTitle}>{title}</p>
        <a href={driver.href} {...external} className={styles.row} style={{ color }}>
          {driver.name}
        </a>
        <p className={styles.row} style={{ color }}>
          {lines[0]}
        </p>
        <p className={cx(styles.row, styles.rowSmall)} style={{ color }}>
          {lines[1]}
        </p>
      </div>
    </Piece>
  );
}

function Sticky({
  title,
  w,
  pad,
  titleSize,
  size,
  children,
  ...at
}: Placement & { title: string; w: number; pad: number; titleSize: number; size: number; children: ReactNode }) {
  return (
    <Piece {...at} w={w} className={cx(css.shadow, "bg-sticky")} style={{ padding: k(pad), lineHeight: 1.25 }}>
      <h2 className={cx(css.fs, "text-red")} style={{ ...fs([titleSize, titleSize, titleSize]), marginBottom: k(6) }}>
        {title}
      </h2>
      <p className={css.fs} style={fs([size, size, size])}>
        {children}
      </p>
    </Piece>
  );
}

const posters: (Spots & { name: string; page: string; src: string })[] = [
  { name: "Jujutsu Kaisen", page: "Jujutsu_Kaisen", src: "/interests/poster-jujutsu-kaisen.jpg", d: [328, 1414.98, 150, 225], t: [60, 2022.4, 150, 225], p: [37, 3242.2, 150, 225] },
  { name: "DAN DA DAN", page: "Dandadan", src: "/home/poster-dan-da-dan.png", d: [494, 1414.98, 150, 225], t: [226, 2022.4, 150, 225], p: [203, 3242.2, 150, 225] },
  { name: "Demon Slayer: Kimetsu no Yaiba", page: "Demon_Slayer:_Kimetsu_no_Yaiba", src: "/interests/poster-demon-slayer.jpg", d: [660, 1414.98, 150, 225], t: [392, 2022.4, 150, 225], p: [37, 3507.2, 150, 225] },
  { name: "Wind Breaker", page: "Wind_Breaker_(manga)", src: "/interests/poster-wind-breaker.jpg", d: [826, 1414.98, 150, 225], t: [558, 2022.4, 150, 225], p: [203, 3507.2, 150, 225] },
  { name: "My Hero Academia", page: "My_Hero_Academia", src: "/interests/poster-my-hero-academia.jpg", d: [1028, 1414.98, 150, 225], t: [60, 2327.3, 150, 225], p: [37, 3812.1, 150, 225] },
  { name: "Attack on Titan", page: "Attack_on_Titan", src: "/interests/poster-attack-on-titan.jpg", d: [1194, 1414.98, 150, 225], t: [226, 2327.3, 150, 225], p: [203, 3812.1, 150, 225] },
];

const shelves: Spots[] = [
  { d: [312, 1639.98, 680, 18], t: [44, 2247.4, 680, 18], p: [21, 3732.2, 348, 18] },
  { d: [1012, 1639.98, 348, 18], t: [44, 2552.3, 348, 18], p: [21, 4037.1, 348, 18] },
];

function ShelfLabel({ children, ...at }: Placement & { children: ReactNode }) {
  return (
    <Piece {...at} className={cx(css.shadow, css.fs, styles.shelfLabel)} style={fs([24, 24, 24])}>
      {children}
    </Piece>
  );
}

export default function Interests() {
  return (
    <Board>
      <SiteMenu />
      <main>
        <PageIntro title="When I'm not building things" size={[42, 36, 32]} to={start} />
        <Section from={start} to={end} label="What I like">
          <Text as="div" d={[0, 255, 1440]} t={[0, 228, 768]} p={[0, 233, 390]} size={[18, 18, 18]}>
            <MusicCard compact />
          </Text>

          <Piece
            d={[962, 245, 272.38, 248.68]}
            t={[40, 870.4, 210.3, 192, 0.7718]}
            p={[20, 1574.4, 220.4, 201.3, 0.8092]}
            r={-1.8}
            w={264.96}
            h={240.48}
            className={cx(css.shadow, "bg-paper")}
          >
            <a href={wiki("Max_Verstappen")} {...external}>
              <Pic src="/home/photo-max-verstappen.png" alt="Max Verstappen holding up a trophy" x={8.64} y={8.64} w={247.68} h={198} priority />
            </a>
            <Scrap
              href={wiki("Formula_One")}
              name="Formula One"
              src={{ edge: "/home/f1-paper-edge.svg", paper: "/home/f1-paper.svg", logo: "/home/f1-logo.png" }}
              box={[4.03, 176.83, 176.26, 82.25]}
              border={3.91}
              logo={[24.48, 25.21, 127.3, 31.82]}
            />
          </Piece>
          <PitBoard
            title="F1, 2026"
            color="#e9f53c"
            driver={{ name: "MAX", href: wiki("Max_Verstappen") }}
            lines={["P2", "5 WINS"]}
            d={[1212.84, 256.2, 176.68, 231.71]}
            t={[233.6, 879.1, 136.4, 178.9, 0.7717]}
            p={[223, 1583.4, 143, 187.5, 0.8094]}
            r={2.5}
          />
          <Sticky
            title="F1"
            w={194}
            pad={17.28}
            titleSize={21.6}
            size={20}
            d={[1215.44, 438.07, 199.72, 173.99]}
            t={[172, 1061.6, 199.7, 174]}
            p={[168, 1750.8, 199.7, 174]}
            r={-2}
          >
            I don&apos;t have a favorite team. I just like Max Verstappen.
          </Sticky>

          <Piece
            d={[950, 617.98, 249.68, 227.96]}
            t={[398, 870.4, 203.4, 185.7, 0.8144]}
            p={[20, 1960.8, 213.2, 194.7, 0.8539]}
            r={1.8}
            w={242.88}
            h={220.44}
            className={cx(css.shadow, "bg-paper")}
          >
            <a href={wiki("Marc_M%C3%A1rquez")} {...external}>
              <Pic src="/interests/photo-marc-marquez.png" alt="Marc Marquez celebrating beside a trophy" x={7.92} y={7.92} w={227.04} h={181.5} priority />
            </a>
            <Scrap
              href={wiki("Grand_Prix_motorcycle_racing")}
              name="MotoGP"
              src={{ edge: "/interests/motogp-paper-edge.svg", paper: "/interests/motogp-paper.svg", logo: "/interests/motogp-logo.png" }}
              box={[44.35, 162.1, 161.57, 75.4]}
              border={3.59}
              logo={[15.26, 27.22, 131.05, 20.95]}
            />
          </Piece>
          <PitBoard
            title="MotoGP, 2026"
            color="#ff5a3c"
            driver={{ name: "93", href: wiki("Marc_M%C3%A1rquez") }}
            lines={["P1", "LAST LAP"]}
            d={[1193.2, 627.15, 161.96, 212.4, 0.9167]}
            t={[596.1, 877.9, 131.9, 173, 0.7465]}
            p={[227.7, 1968.7, 138.3, 181.4, 0.783]}
            r={-2.5}
          />
          <Sticky
            title="MotoGP"
            w={212}
            pad={15.84}
            titleSize={21}
            size={18}
            d={[1176.39, 810.7, 217.28, 162.26]}
            t={[506.6, 1062.1, 217.3, 162.3]}
            p={[144.6, 2137.5, 217.3, 162.3]}
            r={2}
          >
            Marc Marquez won one last title, then retired. So I stopped watching
            too. #sad
          </Sticky>

          <Piece
            d={[78, 1009.98, 368.08, 273.98]}
            t={[40, 1273.3, 330, 245.6, 0.8967]}
            p={[20, 2339.8, 300, 223.3, 0.815]}
            r={-1.8}
            w={360}
            h={262.8}
            className={cx(css.shadow, "bg-paper")}
          >
            <a href={wiki("Real_Madrid_CF")} {...external}>
              <Pic src="/interests/photo-real-madrid-squad.png" alt="Real Madrid squad" x={10.8} y={10.8} w={338.4} h={216} />
            </a>
          </Piece>
          <Piece
            d={[473, 1021.98, 494, 205.5]}
            t={[137, 1539, 494, 205.5]}
            p={[20, 2577.1, 350, 148.9, 0.7085]}
            w={494}
            className={cx(css.shadow, styles.score)}
          >
            <p>Full time</p>
            <div>
              <a href={wiki("Real_Madrid_CF")} {...external} className="relative" style={{ width: k(86.18), height: k(115.9) }}>
                <Pic src="/home/real-madrid-crest.png" alt="Real Madrid" w={86.18} h={115.9} />
              </a>
              <span>1</span>
              <span className={styles.dash}>-</span>
              <span>1</span>
              <a href={wiki("FC_Barcelona")} {...external} className="relative" style={{ width: k(104.84), height: k(106.4) }}>
                <Pic src="/home/fc-barcelona-crest.png" alt="FC Barcelona" w={104.84} h={106.4} />
              </a>
            </div>
          </Piece>
          <Piece
            d={[992, 1009.98, 368.08, 273.98]}
            t={[398, 1273.3, 330, 245.6, 0.8967]}
            p={[70, 2748, 300, 223.3, 0.815]}
            r={1.8}
            w={360}
            h={262.8}
            className={cx(css.shadow, "bg-paper")}
          >
            <a href={wiki("FC_Barcelona")} {...external}>
              <Pic src="/interests/photo-fc-barcelona-squad.png" alt="FC Barcelona squad" x={10.8} y={10.8} w={338.4} h={216} />
            </a>
          </Piece>
          <Sticky
            title="Football"
            w={269}
            pad={20.4}
            titleSize={25.5}
            size={22}
            d={[590, 1209.98, 274.55, 172.89]}
            t={[243.8, 1730.5, 274.5, 172.9]}
            p={[74.8, 2963.3, 274.5, 172.9]}
            r={2}
          >
            I support Real Madrid and FC Barcelona at the same time.
          </Sticky>

          <Text as="h2" d={[80, 1480.98, 200]} t={[40, 1957.4, 688]} p={[20, 3184.2, 350]} size={[40, 36, 30]}>
            Anime and manga
          </Text>
          {shelves.map((s) => (
            <Text key={s.d[0]} {...s} size={[18, 18, 18]} className={styles.shelf}>
              {""}
            </Text>
          ))}
          {/* Phones fit two posters per shelf, so they need a third one. */}
          <div className={css.onlyPhone}>
            <Text d={[21, 3467.2]} t={[21, 3467.2]} p={[21, 3467.2, 348, 18]} size={[18, 18, 18]} className={styles.shelf}>
              {""}
            </Text>
          </div>
          {posters.map(({ name, page, src, ...at }) => (
            <Text key={name} as="div" {...at} size={[18, 18, 18]} className={styles.poster}>
              <a href={wiki(page)} {...external}>
                <Pic src={src} alt={`${name} poster`} w={150} h={225} style={{ borderRadius: k(4) }} />
              </a>
            </Text>
          ))}
          <ShelfLabel d={[332, 1645.98, 128.16, 49.31]} t={[64, 2252, 128.2, 49.3]} p={[41, 3736.8, 128.2, 49.3]} r={-1.5}>
            Still going
          </ShelfLabel>
          <ShelfLabel d={[1032, 1645.98, 111.17, 48.86]} t={[62.8, 2560.3, 111.2, 48.9]} p={[39.8, 4045.1, 111.2, 48.9]} r={1.5}>
            Finished
          </ShelfLabel>
        </Section>
      </main>
      <PageEnd y={end} to={[1860, 2773, 4204]} />
    </Board>
  );
}

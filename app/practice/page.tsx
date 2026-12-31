import type { Metadata } from "next";
import Link from "next/link";
import { Note, Picture, Text } from "@/components/case-study/case-study";
import { Board, collage as css, Section, SectionHead, Tape } from "@/components/collage/collage";
import type { Trio, Vars } from "@/components/collage/collage";
import { SiteMenu } from "@/components/site-menu";
import styles from "./practice.module.css";

export const metadata: Metadata = {
  title: "Practice and half-finished",
  description: "Seven small designs: app and homepage redesigns made for fun, and recruitment tasks.",
};

const y = {
  fun: [426, 383, 389],
  tasks: [2031.81, 2513.31, 1880.38],
  end: [3571.29, 4023.81, 3306.45],
  bottom: [3760, 4177, 3430],
} satisfies Record<string, Trio>;

/** How much shorter these desktop parts are than in Figma. The title is also shorter on tablets. */
const TITLE_CUT = [35, 15];
const STREAMING_CUT = 77.75;
const VENCENT_CUT = 109;

type Frame = readonly [x: number, y: number, width: number, height: number];

type Work = {
  name: string;
  text: string;
  date: string;
  src: string;
  alt: string;
  priority?: boolean;
  d: Frame;
  t: Frame;
  p: Frame;
};

const fun: Work[] = [
  {
    name: "Phoning redesign",
    text: "A softer login screen.",
    date: "Personal, 2022",
    src: "phoning.png",
    alt: "Phoning login screen on white, with a green and purple logo and buttons",
    priority: true,
    d: [80, 526, 250, 541.49],
    t: [40, 462, 275, 595.64],
    p: [20, 452, 167, 361.71],
  },
  {
    name: "FANS redesign",
    text: "A redesign of a fan app.",
    date: "Personal, 2024",
    src: "fans.png",
    alt: "FANS login screen on black, with an email field and a blue button",
    priority: true,
    d: [380, 526, 250, 542.22],
    t: [331, 462, 275, 596.44],
    p: [203, 452, 167, 362.2],
  },
  {
    name: "Kohji homepage",
    text: "A clothing shop that only exists as a homepage.",
    date: "Personal, 2024",
    src: "kohji.png",
    alt: "Two parts of the Kohji homepage, with photos of coats and dresses",
    priority: true,
    d: [690, 526, 660, 371.25],
    t: [40, 1196.44, 688, 387],
    p: [20, 1004.71, 350, 196.88],
  },
  {
    name: "Streaming landing page",
    text: "A landing page for an anime streaming site.",
    date: "Personal, 2023",
    src: "streaming.png",
    alt: "Streaming site landing page showing My Hero Academia with a play button",
    d: [80, 1294.22, 640, 414.84],
    t: [40, 1727.44, 688, 445.93],
    p: [20, 1352.59, 350, 226.85],
  },
];

const tasks: Work[] = [
  {
    name: "Beasiswapadi",
    text: "A place to add and manage scholarships.",
    date: "Recruitment task, 2024",
    src: "beasiswapadi.png",
    alt: "Beasiswapadi homepage with the headline Streamline Your Power and a drawing of a stack of books",
    d: [80, 2131.81, 620, 369.7],
    t: [40, 2592.31, 336, 200.36],
    p: [20, 1943.38, 350, 208.7],
  },
  {
    name: "MailFlow",
    text: "An inbox where every email has a status.",
    date: "Recruitment task, 2025",
    src: "mailflow.png",
    alt: "MailFlow inbox: a table of emails with colored status labels",
    d: [740, 2131.81, 620, 388.07],
    t: [392, 2592.31, 336, 210.31],
    p: [20, 2273.09, 350, 219.07],
  },
  {
    name: "Vencent",
    text: "Helps a business find the right vendor.",
    date: "Recruitment task, 2025",
    src: "vencent.png",
    alt: "Vencent landing page: Temukan Partner Bisnis yang Tepat, Lebih Cepat, above two phone screens",
    d: [80, 2737.89, 460, 501.4],
    t: [40, 2974.62, 644, 701.96],
    p: [20, 2619.16, 350, 381.5],
  },
];

function Project({ name, text, date, src, alt, priority, d, t, p }: Work) {
  const caption: Vars = {
    "--x-d": d[0] + 12,
    "--y-d": d[1] + d[3] + 36,
    "--x-t": t[0] + 3,
    "--y-t": t[1] + t[3] + 21,
    "--w-t": t[2] - 6,
    "--x-p": p[0] + 3,
    "--y-p": p[1] + p[3] + 18,
    "--w-p": p[2] - 6,
  };
  return (
    <article>
      <Picture src={`/practice/${src}`} alt={alt} priority={priority} d={d} t={t} p={p} />
      <div className={styles.caption} style={caption}>
        <h3>{name}</h3>
        <p>{text}</p>
        <p className={styles.date}>{date}</p>
      </div>
    </article>
  );
}

export default function PracticePage() {
  return (
    <Board>
      <SiteMenu />
      <main>
        <Section from={[0, 0, 0]} to={[y.fun[0] - TITLE_CUT[0], y.fun[1] - TITLE_CUT[1], y.fun[2]]} label="Introduction">
          <Text d={[80, 101]} t={[40, 90]} p={[20, 73]} size={[20.5, 19.5, 18]}>
            <Link href="/#projects" className={css.link}>
              Back to all projects
            </Link>
          </Text>
          <Text as="h1" d={[80, 165]} t={[40, 192]} p={[20, 157, 350]} size={[42, 36, 32]}>
            Practice and half-finished
          </Text>
          <Text d={[82, 236, 900]} t={[42, 253, 684]} p={[22, 263, 346]} size={[30, 27, 24]}>
            Redesigns I did for fun, and tasks I did to get in somewhere.
          </Text>
        </Section>

        <Section media={0.85} from={y.fun} to={[y.tasks[0] - STREAMING_CUT, y.tasks[1], y.tasks[2]]}>
          <SectionHead title="For fun" />
          {fun.map((work) => (
            <Project key={work.name} {...work} />
          ))}
          <Note
            width={340}
            d={[810, 1386, 343.91, 129.79]}
            t={[50, 2309.78, 335.29, 111.53]}
            p={[22, 1699.41, 319.02, 102.97]}
            r={-2}
          >
            <p>The oldest one here is from 2022. Please be nice to it.</p>
          </Note>
          <Tape
            d={[935, 1380.97, 94.71, 30.36]}
            t={[171, 2298.68, 94.71, 30.36]}
            p={[135, 1688.03, 94.71, 30.36]}
            r={-3}
            w={93.5}
            h={25.5}
          />
        </Section>

        <Section media={0.85} from={y.tasks} to={[y.end[0] - VENCENT_CUT, y.end[1], y.end[2]]}>
          <SectionHead title="Recruitment tasks" />
          {tasks.map((work) => (
            <Project key={work.name} {...work} />
          ))}
          <Note
            plain
            width={340}
            d={[658.44, 2944, 343.16, 127.45]}
            t={[383.21, 3824.58, 334.66, 109.23]}
            p={[50.1, 3131.66, 318.45, 100.79]}
            r={1.6}
          >
            <p>I didn&apos;t get in, but I kept the work.</p>
          </Note>
          <Tape
            d={[783.93, 2932, 94.49, 29.39]}
            t={[505.93, 3812.58, 94.49, 29.39]}
            p={[163.93, 3119.66, 94.49, 29.39]}
            r={2.4}
            w={93.5}
            h={25.5}
          />
        </Section>
      </main>

      <Section from={y.end} to={y.bottom} label="More projects">
        <Text d={[80, 3571.29]} t={[40, 4023.81]} p={[20, 3306.45]} size={[32, 30, 28]}>
          <Link href="/projects/cobitter" className={css.link}>
            Next: Cobitter
          </Link>
        </Text>
        <Text d={[80, 3656.29]} t={[40, 4098.81]} p={[20, 3369.45]} size={[20.5, 19.5, 18]}>
          <Link href="/#projects" className={css.link}>
            Back to all projects
          </Link>
        </Text>
        <Text d={[1268, 3656.29]} t={[640, 4098.81]} p={[289, 3369.45]} size={[20.5, 19.5, 18]}>
          <a href="#top" className={css.link}>
            Back to top
          </a>
        </Text>
      </Section>
    </Board>
  );
}

import type { Metadata } from "next";
import { CaseStudy, Note, Picture, Text } from "@/components/case-study/case-study";
import { collage as css, cx, Pic, Piece, Section, SectionHead, Tape } from "@/components/collage/collage";
import type { Trio } from "@/components/collage/collage";
import styles from "./sibangku.module.css";

export const metadata: Metadata = {
  title: "SIBANGKU",
  description: "A site where students find their exam seat and schedule. A Django team project.",
};

const dir = "/projects/sibangku";

const y = {
  front: [807, 791.63, 1011.18],
  notes: [1640, 1495, 1455],
  contents: [1993, 1776, 1882],
  missing: [2460, 2190, 2235],
  end: [2750, 2425.57, 2437.87],
  bottom: [2924, 2585, 2567],
} satisfies Record<string, Trio>;

/** How much shorter the desktop front page picture is than in Figma. */
const PICTURE_CUT = 125;

const pages = [
  { name: "Login", use: "Get your own exam schedule" },
  { name: "Jadwal", use: "Exam schedules", lang: "id" },
  { name: "Ruangan", use: "Exam rooms", lang: "id" },
  { name: "Pengawas", use: "Exam supervisors", lang: "id" },
];

export default function Sibangku() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.54% -0.72% -1.63% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.42% -1.39% -1.26% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 468], p: [12, 108, 366, 609] },
      }}
      hero={
        <>
          <h1>
            <Piece
              d={[130, 174, 315.59, 176.24]}
              t={[68, 164, 300, 167.54, 0.9506]}
              p={[40, 136, 250, 139.62, 0.7922]}
              r={-2}
              w={310}
              h={165.53}
              className={cx(css.shadow, "bg-paper")}
            >
              <Pic src={`${dir}/logo.png`} alt="SIBANGKU" priority x={20} y={20} w={270} h={125.53} />
            </Piece>
          </h1>
          <Text
            d={[146, 371, 620]}
            t={[68, 353.54, 290]}
            p={[40, 293.62, 314]}
            size={[32, 30, 28]}
            className="text-paper"
          >
            Find out where your exam seat is.
          </Text>
          <Piece
            d={[958, 181, 361.55, 314.83, 0.8]}
            t={[410, 216.51, 290, 252.53, 0.6417]}
            p={[74.42, 452.62, 241.16, 210, 0.5336]}
            r={2.5}
            w={436}
            h={374.87}
            className={cx(css.shadow, "bg-white")}
          >
            <Pic src={`${dir}/checklist-drawing.png`} priority x={18} y={18} w={400} h={338.87} />
          </Piece>
        </>
      }
      tag={{
        text: "Team project, 2026",
        d: [143.82, 427, 202.86, 55.72],
        t: [65.95, 498.54, 202.86, 55.72],
        p: [38.12, 383.62, 179.71, 50.72],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [110, 506],
        t: [60, 560, 648],
        p: [32, 683, 326],
        items: [
          ["Course", "Software Engineering Project"],
          ["Built with", "Django, Python"],
          ["With", "A team"],
          ["My part", "Work in all four sprints"],
        ],
      }}
      introStart={[695, 722, 957]}
      introEnd={y.front}
      introMedia={0.85}
      introLoosen={60}
      intro={null}
      next={{ href: "/projects/this-website", name: "This website" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section from={y.front} to={[y.notes[0] - PICTURE_CUT, y.notes[1], y.notes[2]]}>
        <SectionHead title="The front page" />
        <Picture
          src={`${dir}/front-page.png`}
          alt="SIBANGKU front page: Selamat Menempuh Ujian, a login button, the checklist drawing, and a footer saying it was brought back to life by PPL C6 Genap 2026"
          d={[80, 933, 800, 500]}
          t={[40, 875.63, 688, 430]}
          p={[20, 1077.18, 350, 218.75]}
        />
        <Note
          width={260}
          d={[920, 1033.93, 263.96, 127]}
          t={[50, 1334.04, 335.29, 111.53]}
          p={[22, 1320.9, 319.02, 102.97]}
          r={-2}
        >
          <p>The footer says who brought it back.</p>
        </Note>
        <Tape
          d={[1005, 1026.11, 94.71, 30.36]}
          t={[171, 1322.94, 94.71, 30.36]}
          p={[135, 1309.52, 94.71, 30.36]}
          r={-3}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section from={y.notes} to={y.contents} label="What it does">
        <Note
          title="What it does"
          width={430}
          d={[144.76, 1670, 435.09, 211.19]}
          t={[35.42, 1522, 336.47, 183.63]}
          p={[17.81, 1486, 320.08, 168.22]}
          r={1.5}
        >
          <p>
            Students log in to get their exam schedule. There are pages for
            rooms and supervisors too.
          </p>
        </Note>
        <Tape
          d={[315.23, 1658, 94.43, 29.15]}
          t={[160, 1510, 94.43, 29.15]}
          p={[134, 1474, 94.43, 29.15]}
          r={2.25}
          w={93.5}
          h={25.5}
        />
        <Note
          title="The original"
          plain
          d={[615, 1694.23, 404.01, 178.72]}
          t={[396, 1523.89, 335.49, 155.07]}
          p={[52, 1684.5, 319.23, 143.68]}
          r={-1.4}
        >
          <p>SIBANGKU is from 2022, and our team brought it back.</p>
        </Note>
        <Tape
          d={[770, 1688.57, 94.37, 28.91]}
          t={[517, 1512.52, 94.37, 28.91]}
          p={[165, 1672.93, 94.37, 28.91]}
          r={-2.1}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section from={y.contents} to={y.missing}>
        <SectionHead title="What's in it" />
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Page</th>
              <th scope="col">What it&apos;s for</th>
            </tr>
          </thead>
          <tbody>
            {pages.map(({ name, use, lang }) => (
              <tr key={name}>
                <th scope="row" lang={lang}>
                  {name}
                </th>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section from={y.missing} to={y.end}>
        <Piece
          d={[79.33, 2485, 761.64, 168.95]}
          t={[38.04, 2208.57, 689.49, 153.2]}
          p={[18.73, 2256.87, 350.88, 129.44]}
          r={0.6}
          rPhone={0.4}
          className={cx(css.shadow, styles.missing)}
        >
          <h2>What&apos;s missing here</h2>
          <ul>
            <li>Screenshots from inside the app.</li>
          </ul>
        </Piece>
      </Section>
    </CaseStudy>
  );
}

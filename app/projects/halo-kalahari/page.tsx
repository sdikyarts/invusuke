import type { Metadata } from "next";
import {
  CaseStudy,
  Fidelity,
  Note,
  Screen,
  Text,
} from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import {
  collage as css,
  cx,
  Pic,
  Piece,
  Section,
  SectionHead,
  Tape,
} from "@/components/collage/collage";
import type { Box, Trio } from "@/components/collage/collage";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Halo Kalahari",
  description:
    "An app for asking campus staff questions, designed during an internship and tested with users.",
};

const dir = "/projects/halo-kalahari";

const y = {
  question: [1147.98, 1130.58, 1486.12],
  testing: [2077.46, 1669.38, 2481.71],
  boxes: [2472.53, 1998.98, 2807.41],
  end: [3300.46, 2506.38, 3701.71],
  bottom: [3474, 2665, 3831],
} satisfies Record<string, Trio>;

type Boxes = { d: Box; t: Box; p: Box };

const steps: {
  name: string;
  src: string;
  alt: string;
  number: Spots;
  label: Spots;
  screen: Boxes;
}[] = [
  {
    name: "Felix asks",
    src: "ask-a-question.png",
    alt: "Question form with a topic and a faculty to choose",
    number: { d: [80, 1272.98], t: [40, 1211.58], p: [20, 1598.12] },
    label: { d: [114, 1286.98, 226], t: [68, 1221.58, 132], p: [44, 1608.12, 143] },
    screen: { d: [80, 1336.98, 260, 566.16], t: [40, 1258.58, 160, 348.4], p: [20, 1638.12, 167, 363.65] },
  },
  {
    name: "Lisa passes it on",
    src: "chat-with-student.png",
    alt: "Staff chat with a student and a button to delegate the question",
    number: { d: [420, 1272.98], t: [216, 1211.58], p: [203, 1598.12] },
    label: { d: [454, 1286.98, 226], t: [244, 1221.58, 132], p: [227, 1608.12, 143] },
    screen: { d: [420, 1336.98, 260, 566.16], t: [216, 1258.58, 160, 348.4], p: [203, 1638.12, 167, 363.65] },
  },
  {
    name: "It gets logged",
    src: "delegation-log.png",
    alt: "Delegation page showing the question and who passed it to whom",
    number: { d: [760, 1272.98], t: [392, 1211.58], p: [20, 2024.77] },
    label: { d: [794, 1286.98, 226], t: [420, 1221.58, 132], p: [44, 2034.77, 143] },
    screen: { d: [760, 1336.98, 260, 566.16], t: [392, 1258.58, 160, 348.4], p: [20, 2069.77, 167, 363.65] },
  },
  {
    name: "Lino answers",
    src: "staff-answer.png",
    alt: "The same chat, now answered by the staff member it was passed to",
    number: { d: [1100, 1272.98], t: [568, 1211.58], p: [203, 2024.77] },
    label: { d: [1134, 1286.98, 226], t: [596, 1221.58, 132], p: [227, 2034.77, 143] },
    screen: { d: [1100, 1336.98, 260, 566.16], t: [568, 1258.58, 160, 348.4], p: [203, 2069.77, 167, 363.65] },
  },
];

const requests = [
  "Pass a chat to one specific contact.",
  "Put active chats and chat history together.",
  "Filter chats by where they came from.",
];

const frames: { src: string; alt: string; hi?: boolean; screen: Boxes; chip: Boxes }[] = [
  {
    src: "home-lo-fi.png",
    alt: "Wireframe of the home screen with placeholder text",
    screen: { d: [80, 2598.53, 270, 585.51], t: [40, 2082.98, 160, 346.97], p: [20, 2873.41, 167, 362.15] },
    chip: { d: [92.26, 3160.04, 63.36, 42.14], t: [46.92, 2407.95, 50.05, 32.69], p: [26.92, 3213.56, 50.05, 32.69] },
  },
  {
    src: "home-hi-fi.png",
    alt: "Final home screen with chat, news and frequently asked questions",
    hi: true,
    screen: { d: [382, 2598.53, 270, 587.93], t: [216, 2082.98, 160, 348.4], p: [203, 2873.41, 167, 363.65] },
    chip: { d: [394.26, 3162.46, 63.36, 42.14], t: [222.92, 2409.38, 50.05, 32.69], p: [209.92, 3215.06, 50.05, 32.69] },
  },
  {
    src: "chat-lo-fi.png",
    alt: "Wireframe of the chat screen with placeholder text",
    screen: { d: [790, 2598.53, 270, 585.51], t: [392, 2082.98, 160, 346.97], p: [20, 3275.06, 167, 362.15] },
    chip: { d: [802.26, 3160.04, 63.36, 42.14], t: [398.92, 2407.95, 50.05, 32.69], p: [26.92, 3615.21, 50.05, 32.69] },
  },
  {
    src: "staff-chat-hi-fi.png",
    alt: "Final staff chat screen with student questions and delegation",
    hi: true,
    screen: { d: [1092, 2598.53, 270, 587.93], t: [568, 2082.98, 160, 348.4], p: [203, 3275.06, 167, 363.65] },
    chip: { d: [1104.26, 3162.46, 63.36, 42.14], t: [574.92, 2409.38, 50.05, 32.69], p: [209.92, 3616.71, 50.05, 32.69] },
  },
];

export default function HaloKalahari() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.69% -0.72% -2.07% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.47% -1.39% -1.42% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 370], p: [12, 108, 366, 539] },
      }}
      hero={
        <>
          <Piece
            d={[671, 176, 391.39, 144.75, 0.82]}
            t={[398, 164, 300, 110.95, 0.6285]}
            p={[40, 136, 250, 92.46, 0.5238]}
            r={-2}
            w={472}
            h={160.14}
            className={cx(css.shadow, "bg-paper")}
          >
            <h1>
              <Pic src="/home/halo-logo.png" alt="Halo Kalahari" x={26} y={26} w={420} h={108.14} priority />
            </h1>
          </Piece>
          <Text d={[687, 336, 600]} t={[398, 296.95, 316]} p={[40, 246.46, 314]} size={[32, 30, 28]}>
            An app for asking campus staff questions.
          </Text>
          <Screen
            src={`${dir}/home-hi-fi.png`}
            alt="Home screen cards for chatting with customer service and reading campus news"
            w={374}
            h={223.96}
            imageHeight={814.39}
            offset={-117.94}
            radius={8.5}
            d={[130, 204, 383.41, 240.06]}
            t={[64, 203.19, 290, 181.57]}
            p={[45, 405.46, 300, 187.83]}
            r={2.5}
          />
        </>
      }
      tag={{
        text: "Internship, 2025",
        d: [685, 398, 180.88, 54.76],
        t: [395.95, 400.95, 180.88, 54.76],
        p: [38.12, 336.46, 160.72, 49.89],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [380, 506],
        t: [60, 462, 648],
        p: [32, 613, 326],
        items: [
          ["I was there as", "UI/UX design intern, Qbit"],
          ["Made for", "Students and campus staff"],
          ["Research", "12 interviews"],
          ["Ended as", "A tested prototype"],
        ],
      }}
      introStart={[695, 624, 887]}
      introEnd={y.question}
      intro={
        <>
          <Note
            title="The problem"
            width={434}
            d={[82.76, 805, 439.09, 215.19]}
            t={[34.69, 701, 337.2, 211.62]}
            p={[17.81, 949, 320.08, 168.22]}
            r={1.5}
          >
            <p>
              Students said answers came late, unclear, or not at all. Staff had
              thousands of students to answer.
            </p>
          </Note>
          <Tape
            d={[255.23, 795, 94.43, 29.15]}
            t={[160, 689, 94.43, 29.15]}
            p={[134, 937, 94.43, 29.15]}
            r={2.25}
            w={93.5}
            h={25.5}
          />
          <Note
            title="Who we asked"
            plain
            width={384}
            d={[552, 855.72, 388.02, 182.23]}
            t={[396, 699.41, 335.49, 155.07]}
            p={[52, 1151.22, 319.23, 143.68]}
            r={-1.4}
          >
            <p>12 people between 17 and 45, both students and staff.</p>
          </Note>
          <Tape
            d={[699, 851.57, 94.37, 28.91]}
            t={[517, 688.04, 94.37, 28.91]}
            p={[165, 1139.65, 94.37, 28.91]}
            r={-2.1}
            w={93.5}
            h={25.5}
          />
          <Note
            width={324}
            d={[972, 807.83, 329, 164.08]}
            t={[50, 948.62, 335.29, 111.53]}
            p={[22, 1328.9, 319.02, 102.97]}
            r={-2}
          >
            <p>Felix and Lino are named after two Stray Kids members.</p>
          </Note>
          <Tape
            d={[1089, 804.11, 94.71, 30.36]}
            t={[171, 937.52, 94.71, 30.36]}
            p={[135, 1317.52, 94.71, 30.36]}
            r={-3}
            w={93.5}
            h={25.5}
          />
        </>
      }
      next={{ href: "/projects/weverse-liquid-glass", name: "Weverse in Liquid Glass" }}
      end={{ from: y.end, to: y.bottom }}
    >
      {/* Smaller desktop screens end this section early. */}
      <Section media={0.85} columns={0.73} from={y.question} to={[1999, y.testing[1], y.testing[2]]}>
        <SectionHead title="One question, start to finish" />
        {steps.map((step, i) => (
          <div key={step.name}>
            <Text {...step.number} size={[40, 30, 28]} className="text-red">
              {i + 1}
            </Text>
            <Text as="h3" {...step.label} size={[20.5, 19.5, 18]}>
              {step.name}
            </Text>
            <Screen src={`${dir}/${step.src}`} alt={step.alt} w={260} h={566.16} {...step.screen} />
          </div>
        ))}
      </Section>

      <Section from={y.testing} to={y.boxes}>
        <SectionHead title="What testing asked for" />
        <ul className={styles.messages}>
          {requests.map((request) => (
            <li key={request}>{request}</li>
          ))}
        </ul>
      </Section>

      <Section media={0.85} columns={0.81} from={y.boxes} to={y.end}>
        <SectionHead title="From gray boxes to this" />
        {frames.map((f) => (
          <div key={f.src}>
            <Screen src={`${dir}/${f.src}`} alt={f.alt} w={270} h={f.screen.d[3]} {...f.screen} />
            <Fidelity hi={f.hi} {...f.chip} />
          </div>
        ))}
      </Section>
    </CaseStudy>
  );
}

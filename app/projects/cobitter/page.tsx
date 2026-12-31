import type { Metadata } from "next";
import {
  CaseStudy,
  Chip,
  Fidelity,
  Findings,
  Note,
  Picture,
  Screen,
  Text,
} from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import { Section, SectionHead, Tape } from "@/components/collage/collage";
import type { Box, Trio } from "@/components/collage/collage";

export const metadata: Metadata = {
  title: "Cobitter",
  description: "Practice IT audits on example cases. A lo-fi and hi-fi app design.",
};

const dir = "/projects/cobitter";
const navy = "#1f368c";

const y = {
  ai: [1443.04, 1451.58, 1825.33],
  steps: [2209, 2379.93, 3153.75],
  wireframes: [3225.04, 3935.41, 5131.54],
  findings: [4125.04, 4539.33, 6188.86],
  end: [4521.04, 5152.98, 6799.25],
  bottom: [4695, 5312, 6928],
} satisfies Record<string, Trio>;

const chats: { src: string; alt: string; d: Box; t: Box; p: Box }[] = [
  {
    src: "ai-chat-lo-fi.png",
    alt: "Wireframe of the AI chat asking what evidence supports an answer",
    d: [80, 1553.04, 250, 544],
    t: [40, 1535.58, 218.67, 475.82],
    p: [20, 1935.33, 167, 363.39],
  },
  {
    src: "hint-lo-fi.png",
    alt: "Wireframe asking whether to use a hint, which lowers the bonus from 1.5 to 1.3",
    d: [350, 1553.04, 250, 544],
    t: [274.67, 1535.58, 218.67, 475.82],
    p: [203, 1935.33, 167, 363.39],
  },
  {
    src: "score-lo-fi.png",
    alt: "Wireframe of the score screen showing 112 XP and a base score of 86 out of 100",
    d: [620, 1553.04, 250, 544],
    t: [509.33, 1535.58, 218.67, 475.82],
    p: [20, 2324.73, 217, 472.19],
  },
];

type Step = {
  name: string;
  src: string;
  alt: string;
  imageHeight?: number;
  points: number;
  number: Spots;
  label: Spots;
  screen: { d: Box; t: Box; p: Box };
  chip: { d: Box; t: Box; p: Box; r: number };
};

const steps: Step[] = [
  {
    name: "Meet the client",
    src: "meet-the-client.png",
    alt: "Step 1: read the client profile and pick what to ask for",
    imageHeight: 713.65,
    points: 15,
    number: { d: [80, 2360], t: [40, 2498.93], p: [20, 3274.75] },
    label: { d: [114, 2374, 200], t: [68, 2508.93, 190.67], p: [44, 3294.75, 143] },
    screen: { d: [80, 2426, 240, 666], t: [40, 2539.93, 218.67, 606.8], p: [20, 3341.75, 167, 463.43] },
    chip: { d: [248, 3065.16, 60.22, 46.98], t: [210.67, 3128.01, 46.72, 36.31], p: [139, 3786.45, 46.72, 36.31], r: -3 },
  },
  {
    name: "Pick the COBIT domain",
    src: "pick-the-domain.png",
    alt: "Step 2: choose one of five COBIT domains",
    points: 20,
    number: { d: [340, 2360], t: [274.67, 2498.93], p: [203, 3274.75] },
    label: { d: [374, 2374, 200], t: [302.67, 2508.93, 190.67], p: [227, 3294.75, 143] },
    screen: { d: [340, 2426, 240, 666], t: [274.67, 2539.93, 218.67, 606.8], p: [203, 3341.75, 167, 463.43] },
    chip: { d: [505.38, 3066, 68.21, 47.39], t: [443.87, 3130.73, 53.71, 36.67], p: [320.53, 3789.17, 53.71, 36.67], r: 3 },
  },
  {
    name: "Check the evidence",
    src: "check-the-evidence.png",
    alt: "Step 3: choose which client documents to inspect",
    points: 25,
    number: { d: [600, 2360], t: [509.33, 2498.93], p: [20, 3851.17] },
    label: { d: [634, 2374, 200], t: [537.33, 2508.93, 190.67], p: [44, 3861.17, 143] },
    screen: { d: [600, 2426, 240, 666], t: [509.33, 2539.93, 218.67, 606.8], p: [20, 3908.17, 167, 463.43] },
    chip: { d: [768, 3065.16, 66.22, 47.29], t: [680, 3128.01, 51.71, 36.57], p: [139, 4352.77, 51.71, 36.57], r: -3 },
  },
  {
    name: "Name the findings",
    src: "name-the-findings.png",
    alt: "Step 4: pick the finding that fits the evidence",
    points: 15,
    number: { d: [860, 2360], t: [40, 3197.73], p: [203, 3851.17] },
    label: { d: [894, 2374, 200], t: [68, 3207.73, 190.67], p: [227, 3861.17, 143] },
    screen: { d: [860, 2426, 240, 666], t: [40, 3238.73, 218.67, 606.8], p: [203, 3908.17, 167, 463.43] },
    chip: { d: [1025.38, 3066, 60.22, 46.98], t: [209.2, 3829.42, 46.72, 36.31], p: [320.53, 4355.49, 46.72, 36.31], r: 3 },
  },
  {
    name: "Recommend a fix",
    src: "recommend-a-fix.png",
    alt: "Step 5: choose the recommendation and finish the case",
    points: 25,
    number: { d: [1120, 2360], t: [274.67, 3197.73], p: [20, 4417.48] },
    label: { d: [1154, 2374, 200], t: [302.67, 3207.73, 190.67], p: [44, 4427.48, 193] },
    screen: { d: [1120, 2426, 240, 666], t: [274.67, 3238.73, 218.67, 606.8], p: [20, 4457.48, 217, 602.18] },
    chip: { d: [1288, 3065.16, 66.22, 47.29], t: [445.33, 3826.7, 51.71, 36.57], p: [189, 5040.83, 51.71, 36.57], r: -3 },
  },
];

const frames: {
  src: string;
  alt: string;
  imageHeight?: number;
  hi?: boolean;
  screen: { d: Box; t: Box; p: Box };
  chip: { d: Box; t: Box; p: Box };
  caption?: Spots & { text: string };
}[] = [
  {
    src: "case-list-lo-fi.png",
    alt: "Wireframe of the case list",
    screen: { d: [80, 3335.04, 270, 587.52], t: [40, 4019.41, 160, 348.16], p: [20, 5241.54, 167, 363.39] },
    chip: { d: [92.26, 3899.04, 63.36, 42.14], t: [46.92, 4345.58, 50.05, 32.69], p: [26.92, 5582.94, 50.05, 32.69] },
  },
  {
    src: "case-list-hi-fi.png",
    alt: "Final case list with green, yellow and red cards",
    hi: true,
    screen: { d: [380, 3335.04, 270, 587.52], t: [216, 4019.41, 160, 348.16], p: [203, 5241.54, 167, 363.39] },
    chip: { d: [392.26, 3899.04, 63.36, 42.14], t: [222.92, 4345.58, 50.05, 32.69], p: [209.92, 5582.94, 50.05, 32.69] },
    caption: {
      d: [84, 3967.04, 540],
      t: [43, 4393.58, 320],
      p: [23, 5628.94, 346],
      text: "The colors tell you how hard a case is: green, yellow, then red.",
    },
  },
  {
    src: "step-2-lo-fi.png",
    alt: "Wireframe of step 2 with three answers",
    screen: { d: [790, 3335.04, 270, 587.52], t: [392, 4019.41, 160, 348.16], p: [20, 5705.94, 167, 363.39] },
    chip: { d: [802.26, 3899.04, 63.36, 42.14], t: [398.92, 4345.58, 50.05, 32.69], p: [26.92, 6047.34, 50.05, 32.69] },
  },
  {
    src: "pick-the-domain.png",
    alt: "Final step 2 with all five COBIT domains",
    imageHeight: 750.28,
    hi: true,
    screen: { d: [1090, 3335.04, 270, 587], t: [568, 4019.41, 160, 347.85], p: [203, 5705.94, 167, 363.07] },
    chip: { d: [1102.26, 3899.04, 63.36, 42.14], t: [574.92, 4345.27, 50.05, 32.69], p: [209.92, 6047.01, 50.05, 32.69] },
    caption: {
      d: [794, 3967.04, 560],
      t: [395, 4393.58, 331.86],
      p: [23, 6093.33, 346],
      text: "The lo-fi only had three answers. The hi-fi has all five COBIT domains.",
    },
  },
];

export default function Cobitter() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.64% -0.72% -1.92% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.49% -1.39% -1.47% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 398], p: [12, 108, 366, 522] },
      }}
      hero={
        <>
          <h1>
            <Picture
              src="/home/cobitter-wordmark.png"
              alt="Cobitter"
              priority
              d={[142, 212, 450, 94.87]}
              t={[68, 164, 300, 63.25]}
              p={[40, 136, 250, 52.71]}
            />
          </h1>
          <Text d={[146, 330, 620]} t={[68, 249.25, 330]} p={[40, 206.71, 314]} size={[32, 30, 28]} className="text-paper">
            Practice IT audits on example cases.
          </Text>
          <Picture
            src="/home/cobitter-eagle.png"
            priority
            d={[955, 188, 304.6, 361.5]}
            t={[447.21, 158, 252.79, 300]}
            p={[106.52, 365.71, 176.95, 210]}
          />
        </>
      }
      tag={{
        text: "CAI course, 2026",
        d: [146, 397, 187.53, 53.46],
        t: [68, 346.76, 187.53, 53.46],
        p: [40, 290.95, 166.4, 48.73],
        r: -2,
        size: [22, 22, 19],
      }}
      facts={{
        d: [110, 494],
        t: [60, 490, 648],
        p: [32, 596, 326],
        items: [
          ["My part", "Lo-fi and hi-fi design"],
          ["Made for", "Computer-Assisted Instruction"],
          ["With", "A team"],
          ["Ended as", "A design"],
        ],
      }}
      introStart={[687, 656, 870]}
      introEnd={y.ai}
      intro={
        <>
          <Note
            title="Who it's for"
            d={[72, 830, 406.41, 246.08]}
            t={[34.33, 732, 337.54, 212.19]}
            p={[16.86, 932, 321.01, 192.75]}
            r={1.6}
          >
            <p>
              CS, IS and AI students, and anyone about to become an IT auditor.
              IT auditing is pretty niche now, which is annoying.
            </p>
          </Note>
          {/* This note is only taped down on tablets and phones. */}
          <div className="min-[1200px]:hidden">
            <Tape
              d={[159.93, 720, 94.49, 29.39]}
              t={[159.93, 720, 94.49, 29.39]}
              p={[133.93, 920, 94.49, 29.39]}
              r={2.4}
              w={93.5}
              h={25.5}
            />
          </div>
          <Note
            title="The tricky part"
            plain
            width={393}
            d={[509.38, 880.4, 398.62, 244.53]}
            t={[396, 733.89, 336.86, 211.05]}
            p={[52, 1155.03, 320.4, 191.67]}
            r={-1.4}
          >
            <p>
              I&apos;m not an information systems student. Only two people on
              our team were, and I was in charge of the lo-fi and hi-fi.
            </p>
          </Note>
          <Tape
            d={[661.94, 875.11, 94.71, 30.36]}
            t={[517, 722.68, 94.37, 28.91]}
            p={[165, 1143.63, 94.37, 28.91]}
            r={-3}
            w={93.5}
            h={25.5}
          />
          <Screen
            src={`${dir}/welcome.png`}
            alt="Cobitter welcome screen with sign up and log in buttons"
            w={210}
            h={456.96}
            d={[930, 786.67, 225.82, 464.01]}
            t={[50, 982.94, 164.12, 337.23]}
            p={[22, 1384.7, 160.04, 328.86]}
            r={-2}
          />
          <Screen
            src={`${dir}/sign-up.png`}
            alt="Sign up screen with the eagle's eyes looking over the form"
            w={210}
            h={456.96}
            d={[1150.05, 818, 225.82, 464.01]}
            t={[209.93, 1005.71, 164.12, 337.23]}
            p={[177.96, 1406.9, 160.04, 328.86]}
            r={2}
          />
          <Text d={[960, 1302, 400]} t={[54, 1354.93, 324]} p={[26, 1747.75, 308]} size={[24, 22, 20]}>
            It stares at you while you sign up.
          </Text>
        </>
      }
      next={{ href: "/projects/stuntguard", name: "StuntGuard" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section media={0.85} from={y.ai} to={y.steps}>
        <SectionHead title="The AI won't give you the answer" />
        {chats.map(({ src, ...chat }) => (
          <Screen key={src} src={`${dir}/${src}`} w={250} h={544} {...chat} />
        ))}
        <Note
          width={420}
          d={[930, 1562.05, 425.14, 212.93]}
          t={[386, 2042.71, 337.1, 207.62]}
          p={[52, 2824.65, 320.84, 197.21]}
          r={-1.5}
        >
          <div className="text-[1.04em] min-[1200px]:text-[1.08em] max-[639px]:text-[1.1em]">
            <p>It asks what your evidence is, then it asks again.</p>
            <p>You can take a hint, but your XP bonus drops from ×1.5 to ×1.3.</p>
          </div>
        </Note>
        <Tape
          d={[1078.67, 1563.04, 94.71, 30.36]}
          t={[505.94, 2035.06, 94.43, 29.15]}
          p={[163.94, 2816.79, 94.43, 29.15]}
          r={3}
          w={93.5}
          h={25.5}
        />
        <Text
          d={[934, 1843.04, 400]}
          t={[42, 2284.33, 684]}
          p={[22, 3055.86, 346]}
          size={[22, 21, 18]}
          className="text-red"
        >
          These are still lo-fi. The hi-fi chat only has filler messages.
        </Text>
      </Section>

      <Section media={0.93} from={y.steps} to={y.wireframes}>
        <SectionHead title="One case, five steps" />
        <Text
          d={[82, 2301, 900]}
          t={[42, 2450.93, 684]}
          p={[22, 3205.75, 346]}
          size={[23, 21.5, 20]}
          className="text-muted"
        >
          Each step adds points. Get everything right and you end up with 100.
        </Text>
        {steps.map((step, i) => (
          <div key={step.name}>
            <Text {...step.number} size={[40, 30, 28]} className="text-red">
              {i + 1}
            </Text>
            <Text as="h3" {...step.label} size={[20.5, 19.5, 18]}>
              {step.name}
            </Text>
            <Screen
              src={`${dir}/${step.src}`}
              alt={step.alt}
              w={240}
              h={666}
              imageHeight={step.imageHeight ?? 666.92}
              {...step.screen}
            />
            <Chip {...step.chip} size={[23, 19.5, 19.5]} className="text-paper" style={{ background: navy }}>
              +{step.points}
            </Chip>
          </div>
        ))}
      </Section>

      <Section media={0.85} columns={0.81} from={y.wireframes} to={y.findings}>
        <SectionHead title="Wireframes and final screens" />
        {frames.map((f) => (
          <div key={f.alt}>
            <Screen
              src={`${dir}/${f.src}`}
              alt={f.alt}
              w={270}
              h={587.52}
              imageHeight={f.imageHeight}
              {...f.screen}
            />
            <Fidelity hi={f.hi} {...f.chip} />
            {f.caption && (
              <Text d={f.caption.d} t={f.caption.t} p={f.caption.p} size={[25, 23, 20]}>
                {f.caption.text}
              </Text>
            )}
          </div>
        ))}
      </Section>

      <Section from={y.findings} to={y.end}>
        <Findings
          title="Audit findings"
          color={navy}
          items={[
            { label: "Finding 1", text: "Swap the lorem ipsum for a real case." },
            { label: "Finding 2", text: "Finish the AI chat and the score screen in hi-fi." },
            { label: "Finding 3", text: "The home screen says a case has six steps, but it has five." },
          ]}
        />
        <Screen
          src={`${dir}/home-hi-fi.png`}
          alt="Home screen card saying step 4 of 6"
          w={350}
          h={240}
          imageHeight={761.6}
          offset={-388}
          radius={6}
          d={[950, 4142.83, 358.16, 252.07]}
          t={[50, 4855.14, 332, 233.66]}
          p={[22, 6524.42, 316, 222.4]}
          r={-2}
        />
      </Section>
    </CaseStudy>
  );
}

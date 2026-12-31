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
  title: "StuntGuard",
  description:
    "An app that helps mothers keep up with checkups and catch stunting early. A team UI/UX project.",
};

const dir = "/projects/stuntguard";

const y = {
  notices: [1200, 1294.83, 1609.76],
  prototype: [2323, 2344.17, 3168.38],
  help: [3020, 3228.08, 3832.14],
  color: [3830, 4410.16, 4785.99],
  fixes: [4711, 4985.33, 5773.61],
  end: [5082, 5475.53, 6293.86],
  bottom: [5256, 5635, 6423],
} satisfies Record<string, Trio>;

type Boxes = { d: Box; t: Box; p: Box };

const steps: {
  name: string;
  src: string;
  alt: string;
  h: number;
  number: Spots;
  label: Spots;
  screen: Boxes;
}[] = [
  {
    name: "Mob starts out normal",
    src: "profile-normal.png",
    alt: "Mob's profile with a growth chart and a green label for normal weight",
    h: 712.59,
    number: { d: [80, 1323], t: [40, 1381.83], p: [20, 1716.76] },
    label: { d: [114, 1337, 226], t: [68, 1391.83, 190.67], p: [44, 1736.76, 143] },
    screen: { d: [80, 1389, 260, 712.59], t: [40, 1440.83, 218.67, 599.31], p: [20, 1783.76, 167, 457.7] },
  },
  {
    name: "Mom adds new numbers",
    src: "add-measurements.png",
    alt: "Form for a new date, weight, height and head size",
    h: 563.89,
    number: { d: [380, 1323], t: [274.67, 1381.83], p: [203, 1716.76] },
    label: { d: [414, 1337, 226], t: [302.67, 1391.83, 190.67], p: [227, 1736.76, 143] },
    screen: { d: [380, 1389, 260, 563.89], t: [274.67, 1440.83, 218.67, 474.25], p: [203, 1783.76, 167, 362.19] },
  },
  {
    name: "The chart turns red",
    src: "profile-red.png",
    alt: "Mob's profile again, now with a red label for very low weight",
    h: 712.59,
    number: { d: [680, 1323], t: [509.33, 1381.83], p: [20, 2269.46] },
    label: { d: [714, 1337, 226], t: [537.33, 1391.83, 190.67], p: [44, 2279.46, 193] },
    screen: { d: [680, 1389, 260, 712.59], t: [509.33, 1440.83, 218.67, 599.31], p: [20, 2309.46, 217, 594.74] },
  },
];

const stats: { value: string; label: string; at: Spots; labelAt: Spots }[] = [
  {
    value: "296",
    label: "screens",
    at: { d: [876, 2441], t: [42, 2832.73], p: [22, 3501.61] },
    labelAt: { d: [862, 2517], t: [42, 2917.33], p: [22, 3569.61] },
  },
  {
    value: "728",
    label: "links between them",
    at: { d: [876, 2571], t: [42, 2970.73], p: [22, 3619.61] },
    labelAt: { d: [862, 2647], t: [42, 3055.33], p: [22, 3687.61] },
  },
];

const help: { title: string; text: string; at: Spots; textAt: Spots }[] = [
  {
    title: "Read",
    text: "Articles, videos and infographics, including one on eating well while pregnant.",
    at: { d: [720, 3150], t: [42, 3995.16], p: [22, 4337.99] },
    textAt: { d: [720, 3200, 560], t: [42, 4038.16, 684], p: [22, 4375.99, 346] },
  },
  {
    title: "Ask",
    text: "A forum where parents and health workers answer each other.",
    at: { d: [720, 3310], t: [42, 4124.16], p: [22, 4455.99] },
    textAt: { d: [720, 3360, 560], t: [42, 4167.16, 684], p: [22, 4493.99, 346] },
  },
  {
    title: "Book",
    text: "A pediatrician, a nutritionist, or someone from the posyandu nearby.",
    at: { d: [720, 3470], t: [42, 4224.16], p: [22, 4573.99] },
    textAt: { d: [720, 3520, 560], t: [42, 4267.16, 684], p: [22, 4611.99, 346] },
  },
];

const frames: {
  src: string;
  alt: string;
  h?: number;
  hi?: boolean;
  screen: Boxes;
  chip: Boxes;
  caption?: Spots & { text: string };
}[] = [
  {
    src: "home-lo-fi.png",
    alt: "Gray wireframe of the home screen",
    screen: { d: [80, 3940, 270, 585.58], t: [40, 4494.16, 160, 347.01], p: [20, 4851.99, 167, 362.19] },
    chip: { d: [92.26, 4501.58, 63.36, 42.14], t: [46.92, 4819.17, 50.05, 32.69], p: [26.92, 5192.18, 50.05, 32.69] },
  },
  {
    src: "home-hi-fi.png",
    alt: "Final home screen with two child profiles and a monthly reminder",
    hi: true,
    screen: { d: [380, 3940, 270, 585.58], t: [216, 4494.16, 160, 347.01], p: [203, 4851.99, 167, 362.19] },
    chip: { d: [392.26, 4501.58, 63.36, 42.14], t: [222.92, 4819.17, 50.05, 32.69], p: [209.92, 5192.18, 50.05, 32.69] },
    caption: {
      d: [84, 4580, 560],
      t: [43, 4867.17, 331.85],
      p: [23, 5238.18, 346],
      text: "The kids are named Mob and Lain.",
    },
  },
  {
    src: "forum-lo-fi.png",
    alt: "Gray wireframe of the forum",
    screen: { d: [790, 3940, 270, 585.58], t: [392, 4494.16, 160, 347.01], p: [20, 5291.18, 167, 362.19] },
    chip: { d: [802.26, 4501.58, 63.36, 42.14], t: [398.92, 4819.17, 50.05, 32.69], p: [26.92, 5631.38, 50.05, 32.69] },
  },
  {
    src: "forum-hi-fi.png",
    alt: "Final forum with role tags next to each thread title",
    h: 587.32,
    hi: true,
    screen: { d: [1090, 3940, 270, 587.32], t: [568, 4494.16, 160, 348.04], p: [203, 5291.18, 167, 363.27] },
    chip: { d: [1102.26, 4501.58, 63.36, 42.14], t: [574.92, 4820.2, 50.05, 32.69], p: [209.92, 5632.45, 50.05, 32.69] },
    caption: {
      d: [794, 4580, 560],
      t: [395, 4867.17, 331.85],
      p: [23, 5677.38, 346],
      text: "Tags show who's a parent and who's a health worker.",
    },
  },
];

const fixes = [
  "Use more components, so one fix isn't dozens of edits.",
  "Finish the thread cards. They are still gray in the hi-fi.",
  "The first dot on the weight chart moves between screens.",
];

export default function StuntGuard() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.54% -0.72% -1.63% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.4% -1.39% -1.19% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 470], p: [12, 108, 366, 643] },
      }}
      hero={
        <>
          <Piece
            d={[130, 178, 259.66, 301.23, 0.8]}
            t={[68, 164, 146.54, 170, 0.4515]}
            p={[40, 136, 120.68, 140, 0.3718]}
            r={-2}
            w={312}
            h={365.88}
            className={cx(css.shadow, "bg-paper")}
          >
            <h1>
              <Pic src="/home/stunt-logo.png" alt="StuntGuard" x={22} y={22} w={268} h={321.88} priority />
            </h1>
          </Piece>
          <Text
            d={[510, 228, 330]}
            t={[68, 356, 300]}
            p={[40, 294, 314]}
            size={[32, 30, 28]}
            className="text-[#054a6e]"
          >
            Helps moms keep up with checkups and catch stunting early.
          </Text>
          <Piece
            d={[964, 184, 375.94, 301.79, 0.85]}
            t={[410, 227.6, 290, 232.8, 0.6557]}
            p={[64.2, 487, 261.6, 210, 0.5915]}
            r={2.5}
            w={428}
            h={336.7}
            className={cx(css.shadow, "bg-paper")}
          >
            <Pic src="/home/stunt-clinic.png" x={14} y={14} w={400} h={308.7} priority />
          </Piece>
        </>
      }
      tag={{
        text: "Team project, 2024",
        d: [512, 376, 202.52, 53.99],
        t: [68, 493.99, 202.52, 53.99],
        p: [40, 411.79, 179.39, 49.19],
        r: -2,
        size: [22, 22, 19],
      }}
      facts={{
        d: [110, 500],
        t: [60, 562, 648],
        p: [32, 717, 326],
        items: [
          ["My part", "UI/UX design, with the team"],
          ["Made for", "Mothers and pregnant women"],
          ["Ended as", "A clickable prototype"],
        ],
      }}
      introStart={[693, 728, 929]}
      introEnd={y.notices}
      intro={
        <>
          <Note
            title="What it does"
            width={430}
            d={[72, 793, 435.19, 215.19]}
            t={[35.42, 804, 336.47, 183.63]}
            p={[17.81, 991, 320.08, 168.22]}
            r={1.5}
          >
            <p>
              It tells mothers and pregnant women about checkups and how to
              prevent stunting.
            </p>
          </Note>
          {/* This note is only taped down on tablets and phones. */}
          <div className="min-[1200px]:hidden">
            <Tape
              d={[160, 792, 94.43, 29.15]}
              t={[160, 792, 94.43, 29.15]}
              p={[134, 979, 94.43, 29.15]}
              r={2.25}
              w={93.5}
              h={25.5}
            />
          </div>
          <Note
            title="What stunting is"
            plain
            width={379}
            d={[538.16, 843.74, 384.63, 244.19]}
            t={[396, 805.89, 336.86, 211.05]}
            p={[52, 1189.5, 319.81, 167.67]}
            r={-1.4}
          >
            <p>
              It&apos;s when a child is too short for their age, usually from
              not getting enough nutrition for a long time.
            </p>
          </Note>
          <Tape
            d={[683.72, 836.11, 94.71, 30.36]}
            t={[517, 794.52, 94.37, 28.91]}
            p={[165, 1177.93, 94.37, 28.91]}
            r={-3}
            w={93.5}
            h={25.5}
          />
          <Screen
            src={`${dir}/home-hi-fi.png`}
            alt="Reminder card asking if you have logged your child's growth this month"
            w={410}
            h={149.39}
            imageHeight={889.21}
            offset={-484.62}
            radius={8}
            d={[944.79, 831, 414.96, 163.61]}
            t={[50, 1054.94, 332, 130.9]}
            p={[22, 1395.17, 316, 124.59]}
            r={2}
          />
          <Text d={[970, 1031]} t={[54, 1197.83, 324]} p={[26, 1531.76, 308]} size={[24, 22, 20]}>
            It nags you every month.
          </Text>
        </>
      }
      next={{ href: "/projects/qbook", name: "QBook for Ismaya+" }}
      end={{ from: y.end, to: y.bottom }}
    >
      {/* Smaller desktop screens here and below end their sections early. */}
      <Section media={0.85} from={y.notices} to={[2213, y.prototype[1], y.prototype[2]]}>
        <SectionHead title="It notices when something is off" />
        {steps.map((step, i) => (
          <div key={step.name}>
            <Text {...step.number} size={[40, 30, 28]} className="text-red">
              {i + 1}
            </Text>
            <Text as="h3" {...step.label} size={[20.5, 19.5, 18]}>
              {step.name}
            </Text>
            <Screen src={`${dir}/${step.src}`} alt={step.alt} w={260} h={step.h} {...step.screen} />
          </div>
        ))}
        <Note
          width={360}
          d={[984, 1428, 366, 252]}
          t={[386, 2071.45, 336.96, 202.62]}
          p={[52, 2931.93, 320.45, 182.21]}
          r={-1.5}
        >
          <p>The app compares it with the WHO growth chart.</p>
          <p>
            If the child is very underweight, it tells her to see a
            pediatrician. She can book one in the app.
          </p>
        </Note>
        <Tape
          d={[1118, 1420, 94.71, 30.36]}
          t={[507, 2060.13, 94.43, 29.15]}
          p={[165, 2920.39, 94.43, 29.15]}
          r={3}
          rPhone={-2.25}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section media={0.95} from={y.prototype} to={[2925, y.help[1], y.help[2]]}>
        <SectionHead title="Prototyping was the annoying part" />
        <Screen
          src={`${dir}/profile-screens-board.png`}
          alt="Two rows of ten child profile screens laid out in the design file"
          w={720}
          h={371.68}
          radius={3}
          d={[80, 2430.43, 725.12, 381.69]}
          t={[40, 2418.64, 688, 362.15]}
          p={[20, 3273.52, 350, 184.24]}
          r={-0.8}
        />
        <div className="max-[1199px]:hidden">
          <Tape
            d={[393, 2423, 94.33, 28.75]}
            t={[393, 2423, 94.33, 28.75]}
            r={2}
            w={93.5}
            h={25.5}
          />
        </div>
        {stats.map((stat) => (
          <div key={stat.label}>
            <Text {...stat.at} size={[66, 72, 60]} className="font-bold text-red">
              {stat.value}
            </Text>
            <Text {...stat.labelAt} size={[30, 27, 24]}>
              {stat.label}
            </Text>
          </div>
        ))}
        <Text d={[862, 2712, 420]} t={[42, 3102.33, 684]} p={[22, 3730.61, 346]} size={[25, 23, 20]}>
          Almost every state got its own screen. Back then, not all of us were
          good at Figma yet.
        </Text>
      </Section>

      <Section media={0.85} from={y.help} to={y.color}>
        <SectionHead title="Other ways to get help" />
        <Screen
          src={`${dir}/information-center.png`}
          alt="Information center with articles about stunting"
          w={270}
          h={588.26}
          d={[80, 3130, 270, 588.26]}
          t={[40, 3312.08, 297, 647.09]}
          p={[20, 3942.14, 167, 363.85]}
        />
        <Screen
          src={`${dir}/book-a-consultation.png`}
          alt="Consultation booking with pediatricians, nutritionists and posyandu staff"
          w={270}
          h={586.09}
          d={[390, 3130, 270, 586.09]}
          t={[353, 3312.08, 297, 644.7]}
          p={[203, 3942.14, 167, 362.51]}
        />
        {help.map((item) => (
          <div key={item.title}>
            <Text as="h3" {...item.at} size={[36, 32, 28]} className="text-red">
              {item.title}
            </Text>
            <Text {...item.textAt} size={[26, 24, 21]}>
              {item.text}
            </Text>
          </div>
        ))}
        <Text
          d={[720, 3609, 560]}
          t={[42, 4316.16, 684]}
          p={[22, 4687.99, 346]}
          size={[20.5, 19.5, 18]}
          className="text-muted"
        >
          Posyandu is the local health post for moms and kids.
        </Text>
      </Section>

      <Section media={0.85} columns={0.81} from={y.color} to={y.fixes}>
        <SectionHead title="Before and after color" />
        {frames.map((f) => (
          <div key={f.src}>
            <Screen src={`${dir}/${f.src}`} alt={f.alt} w={270} h={f.h ?? 585.58} {...f.screen} />
            <Fidelity hi={f.hi} {...f.chip} />
            {f.caption && (
              <Text d={f.caption.d} t={f.caption.t} p={f.caption.p} size={[25, 23, 20]}>
                {f.caption.text}
              </Text>
            )}
          </div>
        ))}
      </Section>

      <Section from={y.fixes} to={y.end}>
        <Piece
          d={[79.33, 4711, 762.75, 274.94]}
          t={[37.56, 4985.33, 690.56, 255.19]}
          p={[18.18, 5773.61, 352.06, 299.44]}
          r={0.6}
          rPhone={0.4}
          className={cx(css.shadow, styles.fixes)}
        >
          <h2>What I&apos;d fix</h2>
          <ul>
            {fixes.map((fix) => (
              <li key={fix}>{fix}</li>
            ))}
          </ul>
        </Piece>
        <Screen
          src={`${dir}/home-hi-fi.png`}
          alt="Thread cards on the home screen, still gray"
          w={400}
          h={162.23}
          imageHeight={867.52}
          offset={-641.97}
          radius={6}
          d={[930, 4707.04, 405.42, 176.09]}
          t={[50, 5267.33, 332, 144.2]}
          p={[22, 6104.61, 316, 137.25]}
          r={-2}
        />
      </Section>
    </CaseStudy>
  );
}

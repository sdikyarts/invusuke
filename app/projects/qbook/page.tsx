import type { Metadata } from "next";
import { CaseStudy, Note, Screen, Text } from "@/components/case-study/case-study";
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
  title: "QBook for Ismaya+",
  description:
    "Book, move or cancel a table at Ismaya restaurants. App design for phone, tablet and web.",
};

const dir = "/projects/qbook";

const y = {
  noTable: [1174, 1274.94, 1569.33],
  booking: [1922, 2007.34, 2678.55],
  change: [3354, 3045.19, 4202.81],
  sizes: [4714, 4059.49, 5614.25],
  mistakes: [5595.53, 5439.5, 7422.76],
  end: [6032, 5960.78, 7971.56],
  bottom: [6206, 6120, 8101],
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
    name: "Pick a place",
    src: "pick-a-place.png",
    alt: "DJOURNAL page with opening hours, facilities and a booking button",
    number: { d: [80, 2041], t: [40, 2094.34], p: [20, 2746.55] },
    label: { d: [114, 2055, 200], t: [68, 2104.34, 132], p: [44, 2756.55, 143] },
    screen: { d: [80, 2107, 208, 681.09, 0.8], t: [40, 2153.34, 160, 523.91], p: [20, 2786.55, 167, 546.83] },
  },
  {
    name: "Say who's coming",
    src: "booking-form.png",
    alt: "Booking form with date, time, guests and seating preferences",
    number: { d: [350, 2041], t: [216, 2094.34], p: [203, 2746.55] },
    label: { d: [384, 2055, 200], t: [244, 2104.34, 132], p: [227, 2756.55, 143] },
    screen: { d: [350, 2107, 208, 797.75, 0.8], t: [216, 2153.34, 160, 613.65], p: [203, 2786.55, 167, 640.5] },
  },
  {
    name: "Check everything",
    src: "check-everything.png",
    alt: "Confirmation page listing the reservation, contact details and payment",
    number: { d: [620, 2041], t: [392, 2094.34], p: [20, 3455.05] },
    label: { d: [654, 2055, 200], t: [420, 2104.34, 132], p: [44, 3465.05, 143] },
    screen: { d: [620, 2107, 208, 575.83, 0.8], t: [392, 2153.34, 160, 442.95], p: [20, 3495.05, 167, 462.33] },
  },
  {
    name: "Pay, and done",
    src: "booking-success.png",
    alt: "Booking success page with the reservation and payment details",
    number: { d: [890, 2041], t: [568, 2094.34], p: [203, 3455.05] },
    label: { d: [924, 2055, 200], t: [596, 2104.34, 132], p: [227, 3465.05, 143] },
    screen: { d: [890, 2107, 208, 477.37, 0.8], t: [568, 2153.34, 160, 367.2], p: [203, 3495.05, 167, 383.27] },
  },
];

const options: { src: string; alt: string; screen: Boxes; caption: Spots; text: string }[] = [
  {
    src: "no-tables-first-option.png",
    alt: "No available tables message with a button to choose another schedule",
    screen: { d: [80, 1304, 390, 313.22], t: [40, 1358.94, 336, 269.85], p: [20, 1679.33, 350, 281.09] },
    caption: { d: [84, 1639.22, 370], t: [43, 1642.79, 330], p: [23, 1972.42, 344] },
    text: "One option says sorry, then you start picking again.",
  },
  {
    src: "no-tables-second-option.png",
    alt: "No available tables message that suggests 14:00 and 16:00 instead",
    screen: { d: [530, 1304, 390, 421.69], t: [392, 1358.94, 336, 363.3], p: [20, 2049.42, 350, 378.44] },
    caption: { d: [534, 1747.69, 380], t: [395, 1736.24, 330], p: [23, 2439.86, 344] },
    text: "The other gives you two times close to the one you wanted.",
  },
];

const changes: { name: string; src: string; alt: string; label: Spots; screen: Boxes }[] = [
  {
    name: "Move it",
    src: "reschedule-form.png",
    alt: "Reschedule form where only the date, time and guests can be edited",
    label: { d: [82, 3479], t: [40, 3142.19, 160], p: [20, 4280.81, 167] },
    screen: { d: [80, 3519, 208, 761.00, 0.8], t: [40, 3173.19, 160, 585.39], p: [20, 4310.81, 167, 611] },
  },
  {
    name: "Moved",
    src: "reschedule-success.png",
    alt: "Reschedule success page with the new reservation details",
    label: { d: [352, 3479], t: [216, 3142.19, 160], p: [203, 4280.81, 167] },
    screen: { d: [350, 3519, 208, 450.96, 0.8], t: [216, 3173.19, 160, 346.9], p: [203, 4310.81, 167, 362.07] },
  },
  {
    name: "Or cancel it",
    src: "refund-form.png",
    alt: "Refund confirmation page asking for bank account details",
    label: { d: [622, 3479], t: [392, 3142.19, 160], p: [20, 4959.81, 167] },
    screen: { d: [620, 3519, 208, 483.07, 0.8], t: [392, 3173.19, 160, 371.6], p: [20, 4989.81, 167, 387.85] },
  },
  {
    name: "Money on its way",
    src: "refund-success.png",
    alt: "Refund success page with the refund amount and bank details",
    label: { d: [892, 3479], t: [568, 3142.19, 160], p: [203, 4959.81, 167] },
    screen: { d: [890, 3519, 208, 450.96, 0.8], t: [568, 3173.19, 160, 346.9], p: [203, 4989.81, 167, 362.07] },
  },
];

const sizes: { src: string; alt: string; w: number; h: number; radius: number; screen: Boxes }[] = [
  {
    src: "home-phone.png",
    alt: "Phone home page with one column of restaurants",
    w: 170,
    h: 665.26,
    radius: 12,
    screen: { d: [80, 4834, 170, 665.26], t: [40, 4143.49, 187, 731.78], p: [20, 5724.25, 217, 849.18] },
  },
  {
    src: "home-tablet.png",
    alt: "Tablet home page with two columns of restaurants",
    w: 390,
    h: 520.34,
    radius: 12,
    screen: { d: [290, 4834, 390, 520.34], t: [243, 4143.49, 429, 572.37], p: [20, 6599.43, 350, 466.97] },
  },
  {
    src: "home-web.png",
    alt: "Web home page with three columns of restaurants",
    w: 640,
    h: 399.29,
    radius: 8,
    screen: { d: [720, 4834, 640, 399.29], t: [40, 4905.27, 688, 429.23], p: [20, 7092.4, 350, 218.36] },
  },
];

const mistakes = [
  "Refunds take 1–3 days on one screen and 3–5 on the next.",
  "The reschedule rules still say [max number].",
  '"Availability" is spelled wrong on a button.',
];

const evidence: { src: string; alt: string; w: number; h: number; r: number; screen: Boxes }[] = [
  {
    src: "refund-1-to-3-days.png",
    alt: "Transfer bank note saying the refund takes 1 to 3 business days",
    w: 400,
    h: 55.85,
    r: -1.5,
    screen: { d: [840, 5595.53, 401.32, 66.3], t: [56.99, 5679.31, 255.8, 42.26], p: [28.65, 7712.33, 243.47, 40.22] },
  },
  {
    src: "refund-3-to-5-days.png",
    alt: "Refund success note saying it may take 3 to 5 business days",
    w: 400,
    h: 88.81,
    r: 1.2,
    screen: { d: [948.14, 5672, 401.77, 97.17], t: [125.91, 5728.05, 256.09, 61.93], p: [94.25, 7758.72, 243.75, 58.95] },
  },
  {
    src: "reschedule-rule-3.png",
    alt: "Rule 3: each booking can only be rescheduled up to [max number] times",
    w: 430,
    h: 54.95,
    r: 1,
    screen: { d: [829.04, 5788, 430.89, 62.45], t: [50, 5801.99, 274.65, 39.8], p: [22, 7829.09, 261.41, 37.89] },
  },
  {
    src: "availability-button.png",
    alt: "Find Another Availability button with availability misspelled",
    w: 380,
    h: 80.43,
    r: -1.4,
    screen: { d: [960, 5846.72, 381.85, 89.69], t: [133.47, 5839.42, 243.39, 57.17], p: [101.45, 7864.72, 231.66, 54.41] },
  },
];

export default function QBook() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.61% -0.72% -1.83% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.45% -1.39% -1.35% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 417], p: [12, 108, 366, 567] },
      }}
      hero={
        <>
          <Piece
            d={[130, 182, 365.13, 142.9, 0.82]}
            t={[68, 164, 300, 117.41, 0.6737]}
            p={[40, 136, 250, 97.84, 0.5614]}
            r={-2}
            w={440}
            h={159.01}
            className={cx(css.shadow, "bg-paper")}
          >
            <h1>
              <Pic src="/home/ismaya-qbook.png" alt="QBook" x={30} y={30} w={380} h={99.01} priority />
            </h1>
          </Piece>
          <Text
            d={[146, 350, 430]}
            t={[68, 303.41, 330]}
            p={[40, 251.84, 314]}
            size={[32, 30, 28]}
            className="text-paper"
          >
            Book a table, then change your mind about it.
          </Text>
          <Piece
            d={[930, 172, 407.29, 324.67, 0.88]}
            t={[410, 202.12, 290, 231.18, 0.6266]}
            p={[63.28, 410.84, 263.44, 210, 0.5692]}
            r={2.5}
            w={448}
            h={349.74}
            className={cx(css.shadow, "bg-paper")}
          >
            <Pic src={`${dir}/djournal.png`} alt="Tables among plants at DJOURNAL" x={14} y={14} w={420} h={321.74} priority />
          </Piece>
        </>
      }
      tag={{
        text: "For Ismaya+, 2025",
        d: [612, 226, 203.18, 57.46],
        t: [65.54, 448.41, 203.18, 57.46],
        p: [37.75, 341.84, 180.01, 52.26],
        r: 3,
        size: [22, 22, 19],
      }}
      facts={{
        d: [110, 500],
        t: [60, 509, 648],
        p: [32, 641, 326],
        items: [
          ["I was there as", "UI/UX design intern, Qbit"],
          ["Made for", "Ismaya restaurants"],
          ["Designed for", "Phone, tablet and web"],
        ],
      }}
      introStart={[693, 675, 853]}
      introEnd={y.noTable}
      intro={
        <>
          <Note
            title="What it is"
            width={430}
            d={[72, 795, 435.19, 215.19]}
            t={[35.42, 751, 336.47, 183.63]}
            p={[17.81, 915, 320.08, 168.22]}
            r={1.5}
          >
            <p>
              A way to book a table at DJOURNAL, FLOR, BAKU and other Ismaya
              places.
            </p>
          </Note>
          {/* This note is only taped down on tablets and phones. */}
          <div className="min-[1200px]:hidden">
            <Tape
              d={[160, 739, 94.43, 29.15]}
              t={[160, 739, 94.43, 29.15]}
              p={[134, 903, 94.43, 29.15]}
              r={2.25}
              w={93.5}
              h={25.5}
            />
          </div>
          <Note
            title="Changing a booking"
            plain
            width={387}
            d={[539.27, 845.54, 391.11, 182.4]}
            t={[396, 752.89, 335.49, 155.07]}
            p={[52, 1113.5, 319.23, 143.68]}
            r={-1.4}
          >
            <p>You can move the booking or ask for a refund, right in the app.</p>
          </Note>
          <Tape
            d={[688.07, 838.11, 94.71, 30.36]}
            t={[517, 741.52, 94.37, 28.91]}
            p={[165, 1101.93, 94.37, 28.91]}
            r={-3}
            w={93.5}
            h={25.5}
          />
          <Screen
            src={`${dir}/booking-form.png`}
            alt="Guest counter with rows for adults, children and babies"
            w={390}
            h={218.38}
            imageHeight={1495.78}
            offset={-475.66}
            radius={8}
            d={[952.38, 793, 397.38, 231.86]}
            t={[50, 972.63, 332, 193.71]}
            p={[22, 1295.18, 316, 184.38]}
            r={2}
          />
          <Text d={[980, 1033]} t={[54, 1178.34, 324]} p={[26, 1491.55, 308]} size={[24, 22, 20]}>
            Babies count as guests too.
          </Text>
        </>
      }
      next={{ href: "/projects/halo-kalahari", name: "Halo Kalahari" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section media={0.85} from={y.noTable} to={y.booking}>
        <SectionHead title="When there's no table left" />
        {options.map((option) => (
          <div key={option.src}>
            <Screen
              src={`${dir}/${option.src}`}
              alt={option.alt}
              w={390}
              h={option.screen.d[3] / (option.screen.d[4] ?? 1)}
              radius={18}
              {...option.screen}
            />
            <Text {...option.caption} size={[25, 23, 20]}>
              {option.text}
            </Text>
          </div>
        ))}
        <Note
          plain
          width={364}
          d={[985, 1343.95, 364.19, 164.99]}
          t={[50, 1825.97, 334.72, 111.23]}
          p={[22, 2518.04, 318.61, 106.79]}
          r={-1.6}
        >
          <p className="text-[1.04em] min-[1200px]:text-[1.08em] max-[639px]:text-[1.1em]">
            With the second one, you don&apos;t have to start the form again.
          </p>
        </Note>
        <Tape
          d={[1109.11, 1342, 94.33, 28.75]}
          t={[171, 1814.69, 94.49, 29.39]}
          p={[135, 2506.53, 94.49, 29.39]}
          r={2}
          rPhone={-2.4}
          w={93.5}
          h={25.5}
        />
      </Section>

      {/* Smaller desktop screens in the next two sections end them early. */}
      <Section media={0.85} from={y.booking} to={[3022, y.change[1], y.change[2]]}>
        <SectionHead title="Booking a table" />
        {steps.map((step, i) => (
          <div key={step.name}>
            <Text {...step.number} size={[40, 30, 28]} className="text-red">
              {i + 1}
            </Text>
            <Text as="h3" {...step.label} size={[20.5, 19.5, 18]}>
              {step.name}
            </Text>
            <Screen src={`${dir}/${step.src}`} alt={step.alt} w={260} h={step.screen.d[3] / (step.screen.d[4] ?? 1)} {...step.screen} />
          </div>
        ))}
        <Note
          title="House rules"
          width={296}
          d={[862, 2640, 302, 226]}
          t={[386, 2798.31, 336.28, 176.63]}
          p={[52, 3985.11, 319.95, 163.22]}
          r={-1.5}
        >
          <p>
            Up to 7 days ahead, at least 2 hours before. They hold your table
            for 15 minutes.
          </p>
        </Note>
        <Tape
          d={[960, 2633, 94.71, 30.36]}
          t={[507, 2786.98, 94.43, 29.15]}
          p={[165, 3973.58, 94.43, 29.15]}
          r={3}
          rPhone={-2.25}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section media={0.85} from={y.change} to={[4394, y.sizes[1], y.sizes[2]]}>
        <SectionHead title="When plans change" />
        {changes.map((change) => (
          <div key={change.name}>
            <Text as="h3" {...change.label} size={[20.5, 19.5, 18]}>
              {change.name}
            </Text>
            <Screen
              src={`${dir}/${change.src}`}
              alt={change.alt}
              w={260}
              h={change.screen.d[3] / (change.screen.d[4] ?? 1)}
              {...change.screen}
            />
          </div>
        ))}
        <Note
          width={474}
          d={[358, 4046, 477, 162]}
          t={[382.15, 3798.57, 335.78, 190.91]}
          p={[49.07, 5413.66, 318.86, 146.59]}
          r={1.2}
        >
          <p>
            Moving a booking only lets you change the date, time and guests.
            Everything else is grayed out, so it&apos;s still the same booking.
          </p>
        </Note>
        <Tape
          d={[541, 4030, 94.33, 28.75]}
          t={[506.2, 3786.57, 94.25, 28.42]}
          p={[164.2, 5401.66, 94.25, 28.42]}
          r={-2}
          rPhone={1.8}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section media={0.85} from={y.sizes} to={y.mistakes}>
        <SectionHead title="Same app, bigger screens" />
        {sizes.map(({ screen, src, ...size }) => (
          <Screen key={src} src={`${dir}/${src}`} {...size} {...screen} />
        ))}
        <Text d={[724, 5259.29, 600]} t={[43, 5348.5, 682]} p={[23, 7322.76, 344]} size={[26, 24, 21]}>
          One column on a phone, two on a tablet, three on the web.
        </Text>
      </Section>

      <Section from={y.mistakes} to={y.end}>
        <Piece
          d={[80, 5626, 700, 217]}
          t={[40, 5439.5, 688, 213]}
          p={[20, 7422.76, 350, 258]}
          className={styles.mistakes}
        >
          <h2>Mistakes still in the design</h2>
          <ul>
            {mistakes.map((mistake) => (
              <li key={mistake}>{mistake}</li>
            ))}
          </ul>
        </Piece>
        {evidence.map(({ screen, src, ...item }) => (
          <Screen key={src} src={`${dir}/${src}`} radius={4} {...item} {...screen} />
        ))}
      </Section>
    </CaseStudy>
  );
}

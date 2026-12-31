import type { Metadata } from "next";
import { CaseStudy, Note, Screen, Text } from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import {
  collage as css,
  Pic,
  Piece,
  Section,
  SectionHead,
  Tape,
} from "@/components/collage/collage";
import type { Box, Trio } from "@/components/collage/collage";
import styles from "./sepatubysovan.module.css";

export const metadata: Metadata = {
  title: "sepatubysovan",
  description: "An online shoe store with a staff area and a fake checkout, built with Next.js.",
};

const dir = "/projects/sepatubysovan";

// From the to-do list down, desktop values are 54.45 less than in Figma, because the receipt screen is smaller.
const y = {
  counter: [1133.58, 1027.57, 1315.14],
  buying: [1602, 1568.95, 1975.18],
  todo: [2695.13, 2478.46, 3613.64],
  end: [2989.13, 2740.46, 3872.64],
  bottom: [3163.55, 2899, 4002],
} satisfies Record<string, Trio>;

const links: (Spots & { href: string; text: string })[] = [
  {
    href: "https://sepatubysovan.vercel.app",
    text: "Visit the store",
    d: [670, 972.72],
    t: [400, 877.77],
    p: [24, 1227.26],
  },
  {
    href: "https://github.com/sdikyarts/sepatubysovan",
    text: "See the code",
    d: [875, 972.72],
    t: [400, 924],
    p: [212, 1227.26],
  },
];

type Boxes = { d: Box; t: Box; p: Box; r: number };

const notes: {
  title: string;
  text: string;
  plain?: boolean;
  width: number;
  note: Boxes;
  tape: Boxes;
}[] = [
  {
    title: "Prices",
    text: "The server checks every price and total again, so nobody can invent a discount.",
    plain: true,
    width: 394,
    note: { d: [88.83, 1269.58, 394.1, 208.12], t: [40, 1106.3, 335.59, 181.91], p: [52, 1376.32, 319.28, 166.58], r: 1.2 },
    tape: { d: [239.2, 1257.58, 94.25, 28.42], t: [163.86, 1094.3, 94.25, 28.42], p: [167.55, 1364.32, 94.25, 28.42], r: 1.8 },
  },
  {
    title: "Staff",
    text: "Every staff role is a list of permissions, so new roles need no new code.",
    width: 394,
    note: { d: [525, 1282.77, 393.43, 206.78], t: [392.33, 1125.57, 335, 180.77], p: [18.65, 1576.9, 318.74, 165.49], r: -1 },
    tape: { d: [675, 1275.13, 94.14, 27.94], t: [513.33, 1114.02, 94.14, 27.94], p: [131.65, 1565.21, 94.14, 27.94], r: -1.5 },
  },
  {
    title: "Orders",
    text: "When staff update an order, the customer sees it right away.",
    plain: true,
    width: 384,
    note: { d: [960, 1254.97, 384.57, 179.54], t: [386, 1342.34, 335.98, 156.21], p: [52, 1776.39, 319.67, 144.77], r: -1.6 },
    tape: { d: [1105, 1249.66, 94.49, 29.39], t: [507, 1331.06, 94.49, 29.39], p: [165, 1764.88, 94.49, 29.39], r: -2.4 },
  },
];

const steps: {
  name: string;
  src: string;
  alt: string;
  w: number;
  h: number;
  number: Spots;
  label: Spots;
  screen: { d: Box; t: Box; p: Box };
}[] = [
  {
    name: "Find a pair",
    src: "find-a-pair.jpg",
    alt: "All products page with filters on the left and a grid of shoes",
    w: 405,
    h: 371.78,
    number: { d: [80, 1727], t: [40, 1655.95], p: [20, 2043.18] },
    label: { d: [114, 1741, 371], t: [68, 1665.95, 190.67], p: [44, 2053.18, 326] },
    screen: { d: [80, 1791, 405, 371.78], t: [40, 1696.95, 218.67, 200.73], p: [20, 2083.18, 350, 321.29] },
  },
  {
    name: "Pick a size",
    src: "pick-a-size.jpg",
    alt: "Product page for a New Balance shoe with photos, sizes and an order button",
    w: 405,
    h: 415.28,
    number: { d: [517, 1727], t: [274.67, 1655.95], p: [20, 2432.46] },
    label: { d: [551, 1741, 371], t: [302.67, 1665.95, 190.67], p: [44, 2442.46, 326] },
    screen: { d: [517, 1791, 405, 415.28], t: [274.67, 1696.95, 218.67, 224.22], p: [20, 2472.46, 350, 358.89] },
  },
  {
    name: "Check out",
    src: "check-out.jpg",
    alt: "Checkout page with the address, shipping options and an order summary",
    w: 405,
    h: 375.73,
    number: { d: [954, 1727], t: [509.33, 1655.95], p: [20, 2859.35] },
    label: { d: [988, 1741, 371], t: [537.33, 1665.95, 190.67], p: [44, 2869.35, 326] },
    screen: { d: [954, 1791, 405, 375.73], t: [509.33, 1696.95, 218.67, 202.86], p: [20, 2899.35, 350, 324.71] },
  },
  {
    name: "Get a receipt",
    src: "paid.jpg",
    alt: "Payment successful page with the order details and total",
    w: 624,
    h: 249.85,
    number: { d: [80, 2285.28], t: [40, 1960.17], p: [20, 3258.06] },
    label: { d: [114, 2299.28, 590], t: [68, 1970.17, 660], p: [44, 3268.06, 326] },
    screen: { d: [80, 2349.28, 624, 249.85], t: [40, 2001.17, 688, 275.47], p: [20, 3298.06, 350, 140.14] },
  },
];

const receipt = [
  ["Shoes", "85"],
  ["Language", "Indonesian"],
  ["Payment", "fake"],
];

const todo = [
  "Connect a real payment provider.",
  "Send order emails.",
  "Get the shop's permission to use its photos.",
];

function Dashes() {
  return (
    <span aria-hidden className={styles.dashes}>
      {"-".repeat(40)}
    </span>
  );
}

export default function Sepatubysovan() {
  return (
    <div className={styles.page}>
      <CaseStudy
        papers={{
          d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
          t: { src: `${dir}/hero-tablet.svg`, inset: "-0.59% -0.72% -1.78% -0.72%" },
          p: { src: `${dir}/hero-phone.svg`, inset: "-0.43% -1.39% -1.29% -1.39%" },
          box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 429], p: [12, 108, 366, 594] },
        }}
        hero={
          <>
            <Piece
              d={[134, 161, 348.07, 207.79, 0.8]}
              t={[68, 164, 284.77, 170, 0.6545]}
              p={[40, 136, 234.52, 140, 0.539]}
              r={-4}
              w={420}
              h={231}
              className={css.shadow}
            >
              <Pic src="/home/sepatubysovan-paper.svg" w={420} h={231} priority />
              <h1>
                <Pic
                  src="/home/sepatubysovan-logo.svg"
                  alt="sepatubysovan"
                  x={43.05}
                  y={37.8}
                  w={333.9}
                  h={156.45}
                  priority
                />
              </h1>
            </Piece>
            <Text
              d={[146, 385, 380]}
              t={[68, 356, 330]}
              p={[40, 294, 314]}
              size={[32, 30, 28]}
              className="text-paper"
            >
              A shoe store that never charges anyone.
            </Text>
            <Piece
              d={[865.6, 199.25, 434.05, 281.5, 0.85]}
              t={[410, 229.46, 290, 188.08, 0.5679]}
              p={[45, 453, 300, 194.56, 0.5875]}
              r={2}
              w={500}
              h={313.92}
              className={styles.shopFront}
            >
              <Pic
                src={`${dir}/shop-front.jpg`}
                alt="Shop front with a black and gold running shoe under the words Koleksi Terbaru"
                x={-1}
                y={-1}
                w={500}
                h={738.64}
                priority
              />
            </Piece>
          </>
        }
        tag={{
          text: "Web internship, Imogi Indonesia, 2026",
          d: [480, 447, 367.7, 62.92],
          t: [65.95, 460, 367.7, 62.92],
          p: [38.12, 384, 322.57, 56.96],
          r: 2.5,
          size: [22, 22, 19],
        }}
        facts={{ d: [0, 0], t: [0, 0], p: [0, 0], items: [] }}
        introStart={[620, 557, 702]}
        introEnd={y.counter}
        intro={
          <>
            <Piece
              d={[112.41, 720, 447.44, 301.42]}
              t={[37.41, 621, 338.47, 336.53]}
              p={[26.19, 752, 333.78, 277.58]}
              r={1.5}
              rPhone={0.8}
              className={styles.receipt}
            >
              <p>Next.js, React, Neon Postgres</p>
              <Dashes />
              <dl>
                {receipt.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <Dashes />
              <dl className="font-bold">
                <div>
                  <dt>TOTAL</dt>
                  <dd>Rp0</dd>
                </div>
              </dl>
              <p>The checkout works but the payment is fake, so please don&apos;t expect shoes.</p>
            </Piece>
            <Note
              title="For staff"
              plain
              width={404}
              d={[660, 760, 404.01, 178.72]}
              t={[390, 661, 324.18, 182.77]}
              p={[52, 1063.58, 319.23, 143.68]}
              r={-1.4}
            >
              <p className={styles.staff}>
                There is a staff area for orders, products, promo codes and roles.
              </p>
            </Note>
            <Tape
              d={[815, 754.35, 94.37, 28.91]}
              t={[511, 649.34, 94.37, 28.91]}
              p={[165, 1052.02, 94.37, 28.91]}
              r={-2.1}
              w={93.5}
              h={25.5}
            />
            {links.map(({ href, text, ...at }) => (
              <Text key={href} {...at} size={[30, 30, 28]}>
                <a href={href} target="_blank" rel="noopener" className={css.link}>
                  {text}
                </a>
              </Text>
            ))}
          </>
        }
        next={{ href: "/projects/toporme", name: "TopORME" }}
        end={{ from: y.end, to: y.bottom }}
      >
        <Section from={y.counter} to={y.buying}>
          <SectionHead title="Behind the counter" />
          {notes.map(({ title, text, plain, width, note, tape }) => (
            <div key={title}>
              <Note title={title} plain={plain} width={width} {...note}>
                <p>{text}</p>
              </Note>
              <Tape {...tape} w={93.5} h={25.5} />
            </div>
          ))}
        </Section>

        <Section media={0.85} from={y.buying} to={y.todo}>
          <SectionHead title="Buying a pair" />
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
                w={step.w}
                h={step.h}
                radius={8}
                {...step.screen}
              />
            </div>
          ))}
          <Note
            width={334}
            d={[794, 2389.77, 333.92, 129.44]}
            t={[50, 2305.05, 335.29, 111.53]}
            p={[22, 3463.17, 319.02, 102.97]}
            r={-2}
          >
            <p>The order says paid, but Rp0 left your account.</p>
          </Note>
          <Tape
            d={[914, 2384.39, 94.71, 30.36]}
            t={[171, 2293.95, 94.71, 30.36]}
            p={[135, 3451.79, 94.71, 30.36]}
            r={-3}
            w={93.5}
            h={25.5}
          />
        </Section>

        <Section from={y.todo} to={y.end}>
          <div className={styles.todo}>
            <h2>Before it can sell real shoes</h2>
            <ul>
              {todo.map((item) => (
                <li key={item}>
                  <span aria-hidden className={styles.box}>
                    [ ]
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </CaseStudy>
    </div>
  );
}

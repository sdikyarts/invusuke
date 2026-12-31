import type { Metadata } from "next";
import { CaseStudy, Note, Picture, Screen, Text } from "@/components/case-study/case-study";
import { Pic, Piece, Section, SectionHead, Tape } from "@/components/collage/collage";
import type { Trio } from "@/components/collage/collage";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "OKK UI 2024",
  description: "The missions part of the website for Universitas Indonesia's new student orientation.",
};

const dir = "/projects/okk-ui-2024";

// Desktop pictures are smaller than in Figma, so some sections end earlier than the next one starts.
const y = {
  facts: [695, 683, 874],
  introEnd: [1476, 1249.62, 1474.17],
  students: [1520, 1249.62, 1474.17],
  studentsEnd: [2618, 2534.74, 3724.32],
  committee: [3191.33, 2534.74, 3724.32],
  committeeEnd: [3868, 3121.24, 4688.56],
  missions: [4174.33, 3121.24, 4688.56],
  missionsEnd: [4493.33, 3450.24, 5175.56],
  end: [4508.33, 3450.24, 5175.56],
  bottom: [4682, 3609, 5305],
} satisfies Record<string, Trio>;

const missions = [
  { name: "Misi 1", text: 'Every mission is still called "Lorem Ipsum".' },
  { name: "Misi 2", text: "The desktop table runs off the page." },
  { name: "Misi 3", text: "Show that the three steps scroll sideways on a phone." },
];

export default function OkkUi2024() {
  return (
    <CaseStudy
      papers={{
        d: { src: `${dir}/hero-desktop.svg`, inset: "-0.54% -0.39% -1.63% -0.39%" },
        t: { src: `${dir}/hero-tablet.svg`, inset: "-0.59% -0.72% -1.78% -0.72%" },
        p: { src: `${dir}/hero-phone.svg`, inset: "-0.43% -1.39% -1.3% -1.39%" },
        box: { d: [70, 150, 1300, 380], t: [30, 128, 708, 429], p: [12, 108, 366, 588] },
      }}
      hero={
        <>
          <h1>
            <Picture
              src="/home/okk-logo.png"
              alt="OKK UI 2024"
              priority
              d={[130, 205, 162, 171.53]}
              t={[68, 164, 160.56, 170]}
              p={[40, 136, 132.22, 140]}
            />
          </h1>
          <Text
            d={[326, 219, 380]}
            t={[68, 356, 290]}
            p={[40, 294, 314]}
            size={[32, 30, 28]}
            className="text-paper"
          >
            Where new students hand in their missions.
          </Text>
          <Piece
            d={[820, 198, 180.92, 210.06, 0.85]}
            t={[410, 231.97, 125.38, 145.58, 0.589]}
            p={[45, 453, 129.71, 150.6, 0.6094]}
            r={6}
            w={190}
            h={228.52}
          >
            <Pic src="/home/okk-clock.png" w={190} h={228.52} priority />
          </Piece>
          <Piece
            d={[1070, 206, 194.15, 256.41, 0.85]}
            t={[565.45, 237.33, 134.55, 177.7, 0.589]}
            p={[205.81, 458.54, 139.19, 183.83, 0.6094]}
            r={-6}
            w={200}
            h={282.3}
          >
            <Pic src="/home/okk-bunny.png" w={200} h={282.3} priority />
          </Piece>
        </>
      }
      tag={{
        text: "Event team, 2024",
        d: [326, 322, 189.87, 55.16],
        t: [65.95, 460, 189.87, 55.16],
        p: [38.12, 384, 168.72, 50.24],
        r: 2.5,
        size: [22, 22, 19],
      }}
      facts={{
        d: [110, 506],
        t: [60, 521, 648],
        p: [32, 662, 326],
        items: [
          ["My part", "UI/UX designer"],
          ["Made for", "New students and their mentors"],
          ["Designed for", "Desktop and phone"],
        ],
      }}
      introStart={y.facts}
      introEnd={y.introEnd}
      introMedia={0.85}
      intro={
        <>
          <Picture
            src={`${dir}/banner.jpg`}
            d={[80, 765.44, 1088, 252.36]}
            t={[40, 732.66, 688, 159.58]}
            p={[20, 910.38, 350, 81.18]}
          />
          <Note
            title="What it is"
            width={430}
            d={[144.76, 1130, 435.09, 211.19]}
            t={[34.69, 968, 337.2, 211.62]}
            p={[17.81, 1054, 320.08, 168.22]}
            r={1.5}
          >
            <p>
              OKK is Universitas Indonesia&apos;s new student orientation. This
              part of its website is for missions.
            </p>
          </Note>
          <Tape
            d={[315.23, 1118, 94.43, 29.15]}
            t={[160, 956, 94.43, 29.15]}
            p={[134, 1042, 94.43, 29.15]}
            r={2.25}
            w={93.5}
            h={25.5}
          />
          <Note
            title="How it works"
            plain
            width={404}
            d={[666, 1154.23, 404.77, 209.71]}
            t={[396, 969.89, 336.18, 183.06]}
            p={[52, 1252.5, 319.81, 167.67]}
            r={-1.4}
          >
            <p>
              Find your group, ask your mentor for a key, then type it in to
              hand in your mission.
            </p>
          </Note>
          <Tape
            d={[821, 1148.57, 94.37, 28.91]}
            t={[517, 958.52, 94.37, 28.91]}
            p={[165, 1240.93, 94.37, 28.91]}
            r={-2.1}
            w={93.5}
            h={25.5}
          />
        </>
      }
      next={{ href: "/projects/decibored", name: "decibored" }}
      end={{ from: y.end, to: y.bottom }}
    >
      <Section media={0.85} from={y.students} to={y.studentsEnd}>
        <SectionHead title="For new students" />
        <Screen
          src={`${dir}/missions-desktop.jpg`}
          alt="Desktop missions page with three steps, a submission key field and three mission cards"
          w={760}
          h={1425}
          radius={8}
          d={[80, 1646, 456, 855, 0.6]}
          t={[40, 1333.62, 510.72, 957.6]}
          p={[20, 1540.17, 350, 656.25]}
        />
        <Screen
          src={`${dir}/missions-phone.jpg`}
          alt="The same missions page on a phone, with the steps cut off at the right edge"
          w={240}
          h={1433.33}
          d={[566, 1646, 144, 860, 0.6]}
          t={[566.72, 1333.62, 161.28, 963.2]}
          p={[20, 2222.42, 217, 1295.97]}
        />
        <Note
          width={214}
          d={[765, 1698.67, 216.15, 187.22]}
          t={[50, 2325.23, 335.29, 111.53]}
          p={[22, 3543.36, 319.02, 102.97]}
          r={-2}
        >
          <p>Each mission has its own prop, like the bunny.</p>
        </Note>
        <Tape
          d={[825, 1689.11, 94.71, 30.36]}
          t={[171, 2314.13, 94.71, 30.36]}
          p={[135, 3531.98, 94.71, 30.36]}
          r={-3}
          w={93.5}
          h={25.5}
        />
      </Section>

      <Section media={0.85} from={y.committee} to={y.committeeEnd}>
        <SectionHead title="For the committee" />
        <Screen
          src={`${dir}/submissions-desktop.jpg`}
          alt="Desktop table of submissions with date, username, student number, name and faculty"
          w={860}
          h={517.29}
          radius={8}
          d={[80, 3317.33, 645, 387.97, 0.75]}
          t={[40, 2618.74, 498.21, 299.67]}
          p={[20, 3790.32, 350, 210.53]}
        />
        <Text d={[84, 3728, 640]} t={[43, 2932.42, 493]} p={[23, 4012.85, 344]} size={[25, 23, 20]}>
          Everything a group has handed in, in one table.
        </Text>
        <Screen
          src={`${dir}/submissions-phone.jpg`}
          alt="The same table on a phone, with the last columns cut off"
          w={250}
          h={634.26}
          d={[755, 3317.33, 155, 393.24, 0.62]}
          t={[554.21, 2618.74, 173.79, 440.92]}
          p={[20, 4089.85, 217, 550.54]}
        />
      </Section>

      <Section from={y.missions} to={y.missionsEnd}>
        <SectionHead title="Missions for me" />
        <ul className={styles.missions}>
          {missions.map((mission) => (
            <li key={mission.name} className={styles.mission}>
              <h3>{mission.name}</h3>
              <p>{mission.text}</p>
            </li>
          ))}
        </ul>
      </Section>
    </CaseStudy>
  );
}

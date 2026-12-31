import type { Trio } from "@/components/collage/collage";

type Span = { from: Trio; to: Trio };

const y = {
  hero: [0, 0, 0],
  projects: [1010, 1498.59, 1306.91],
  caseStudies: [2122, 2970.99, 3966.29],
  practice: [3277.95, 4459.93, 4823.48],
  who: [3608.95, 4876.2, 5499.15],
  interests: [4145.64, 5589.51, 6288.89],
  footer: [4605.64, 5959.73, 6880.91],
} satisfies Record<string, Trio>;

/** Where each section starts and ends in the desktop, tablet and phone frames. */
export const sections = {
  // The intro note leads and decibored is smaller than in Figma, so the hero ends earlier.
  hero: { from: y.hero, to: [790, 1345, 1306.91] },
  projects: { from: y.projects, to: y.caseStudies },
  // The second row sits 40 higher than in Figma on desktop.
  caseStudies: { from: y.caseStudies, to: [y.practice[0] - 40, y.practice[1], y.practice[2]] },
  practice: { from: y.practice, to: y.who },
  who: { from: y.who, to: [y.interests[0] + 30, y.interests[1], y.interests[2]] },
  interests: { from: y.interests, to: y.footer },
} satisfies Record<string, Span>;

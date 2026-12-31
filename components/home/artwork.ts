/** Collage layers measured from the desktop frame in Figma, in design pixels. */
export type Layer = {
  x: number;
  y: number;
  w: number;
  h: number;
  src?: string;
  fill?: string;
  radius?: number;
  /** [offset y, blur, color] */
  shadow?: [number, number, string];
};

export type Artwork = {
  w: number;
  h: number;
  paper: string;
  /** The paper SVG is larger than the card because it includes its own shadow. */
  inset: string;
  layers: Layer[];
};

export const artwork = {
  sibangku: {
    w: 366.6,
    h: 257.4,
    paper: "/home/sibangku-paper.svg",
    inset: "-0.45% -1.04% -2.33% -1.02%",
    layers: [
      { x: 124.8, y: 34.32, w: 226.2, h: 191.634, src: "/home/sibangku-drawing.png" },
      { x: 31.2, y: 75.66, w: 101.4, h: 47.142, shadow: [1.56, 3.9, "#1a120840"], src: "/home/sibangku-logo.png" },
      { x: 31.2, y: 133.38, w: 101.4, h: 51.756, shadow: [1.56, 3.9, "#1a120840"], src: "/home/sibangku-login.png" },
    ],
  },
  halo: {
    w: 421.6,
    h: 238,
    paper: "/home/halo-paper.svg",
    inset: "-0.57% -0.74% -2.23% -0.77%",
    layers: [
      { x: 29.92, y: 27.2, w: 204, h: 52.526, src: "/home/halo-logo.png" },
      { x: 29.92, y: 121.04, w: 163.2, h: 62.56, radius: 8.16, shadow: [1.36, 3.4, "#1a12082e"], fill: "#7373d6" },
      { x: 42.16, y: 138.72, w: 139.4, h: 26.683, src: "/home/halo-chatcard.png" },
      { x: 211.48, y: 99.28, w: 180.2, h: 56.222, shadow: [1.36, 3.4, "#1a120840"], src: "/home/halo-bubble-a.png" },
      { x: 221.68, y: 163.88, w: 170, h: 40.8, shadow: [1.36, 3.4, "#1a120840"], src: "/home/halo-bubble-b.png" },
    ],
  },
  weverse: {
    w: 421.6,
    h: 272,
    paper: "/home/weverse-paper.svg",
    inset: "-0.45% -0.81% -1.97% -0.74%",
    layers: [
      { x: 29.92, y: 25.84, w: 156.4, h: 32.424, src: "/home/weverse-logo.png" },
      { x: 29.92, y: 69.36, w: 284.24, h: 109.115, shadow: [1.36, 3.4, "#1a120840"], src: "/home/weverse-tiles.png" },
      { x: 22.44, y: 182.24, w: 361.76, h: 72.352, src: "/home/weverse-nav.png" },
    ],
  },
  okk: {
    w: 421.6,
    h: 278.8,
    paper: "/home/okk-paper.svg",
    inset: "-0.49% -0.79% -1.95% -0.81%",
    layers: [
      { x: 54.06, y: 37.4, w: 102.68, h: 108.72, src: "/home/okk-logo.png" },
      { x: 268.26, y: 34, w: 95.88, h: 115.318, src: "/home/okk-clock.png" },
      { x: 164.9, y: 27.2, w: 91.8, h: 129.575, src: "/home/okk-bunny.png" },
      { x: 64.6, y: 168.64, w: 292.4, h: 91.577, src: "/home/okk-key.png" },
    ],
  },
  stuntguard: {
    w: 376,
    h: 400,
    paper: "/home/stuntguard-paper.svg",
    inset: "-0.34% -1.06% -1.6% -1%",
    layers: [
      { x: 32, y: 22.4, w: 312, h: 240.783, src: "/home/stunt-clinic.png" },
      { x: 32, y: 276.8, w: 80, h: 96.043, src: "/home/stunt-logo.png" },
      { x: 128, y: 288, w: 216, h: 73.609, src: "/home/stunt-tiles.png" },
    ],
  },
  qbook: {
    w: 352,
    h: 400,
    paper: "/home/qbook-paper.svg",
    inset: "-0.36% -1.14% -1.58% -1.14%",
    layers: [
      { x: 32, y: 30.4, w: 152, h: 39.606, src: "/home/ismaya-qbook.png" },
      { x: 32, y: 83.2, w: 288, h: 120, radius: 11.2, shadow: [1.6, 4, "#1a120840"], src: "/home/ismaya-map.png" },
      { x: 32, y: 212.8, w: 288, h: 116.8, radius: 11.2, shadow: [1.6, 4, "#1a12082e"], fill: "white" },
      { x: 56, y: 218.4, w: 240, h: 106.122, src: "/home/ismaya-guests.png" },
      { x: 32, y: 339.2, w: 288, h: 38.615, shadow: [1.6, 4, "#1a120840"], src: "/home/ismaya-button.png" },
    ],
  },
  cobitter: {
    w: 344,
    h: 400,
    paper: "/home/cobitter-paper.svg",
    inset: "-0.34% -1.09% -1.58% -1.14%",
    layers: [
      { x: 36, y: 30.4, w: 272, h: 57.345, src: "/home/cobitter-wordmark.png" },
      { x: 73.6, y: 97.6, w: 196, h: 232.6, src: "/home/cobitter-eagle.png" },
      { x: 36, y: 347.2, w: 272, h: 21.839, src: "/home/cobitter-chips.png" },
    ],
  },
  phoning: {
    w: 181.731,
    h: 125.481,
    paper: "/home/phoning-paper.svg",
    inset: "-0.66% -1.1% -2.66% -1.19%",
    layers: [
      { x: 21.63, y: 15.58, w: 138.462, h: 38.867, src: "/home/phoning-logo.png" },
      { x: 36.78, y: 63.17, w: 108.174, h: 21.193, src: "/home/phoning-login.png" },
      { x: 17.31, y: 92.6, w: 147.116, h: 21.627, radius: 3.462, shadow: [0.865, 2.163, "#1a120840"], src: "/home/phoning-nav.png" },
    ],
  },
  fans: {
    w: 180.911,
    h: 120.608,
    paper: "/home/fans-paper.svg",
    inset: "-0.75% -1.36% -3.25% -1.25%",
    layers: [
      { x: 22.61, y: 24.12, w: 135.684, h: 17.086, src: "/home/fans-logo.png" },
      { x: 22.61, y: 53.27, w: 135.684, h: 18.95, src: "/home/fans-button.png" },
      { x: 22.61, y: 80.41, w: 135.684, h: 19.096, radius: 9.548, shadow: [1.005, 2.513, "#1a12082e"], fill: "white" },
      { x: 30.65, y: 85.43, w: 119.603, h: 8.751, src: "/home/fans-poll.png" },
    ],
  },
  beasiswapadi: {
    w: 182.959,
    h: 118.584,
    paper: "/home/beasiswapadi-paper.svg",
    inset: "-0.54% -0.91% -2.26% -0.83%",
    layers: [
      { x: 69.46, y: 25.07, w: 98.256, h: 73.425, src: "/home/padi-books.png" },
      { x: 13.55, y: 12.2, w: 84.703, h: 12.943, src: "/home/padi-logo.png" },
      { x: 13.55, y: 101.64, w: 155.854, h: 9.741, src: "/home/padi-buttons.png" },
    ],
  },
  kohji: {
    w: 181.994,
    h: 117.959,
    paper: "/home/kohji-paper.svg",
    inset: "-0.54% -0.81% -2.23% -0.83%",
    layers: [
      { x: 13.48, y: 10.11, w: 37.073, h: 18.695, src: "/home/kohji-logo.png" },
      { x: 13.48, y: 33.03, w: 155.032, h: 72.798, shadow: [0.674, 1.685, "#1a120840"], src: "/home/kohji-hero.png" },
    ],
  },
  mailflow: {
    w: 183.56,
    h: 95.604,
    paper: "/home/mailflow-paper.svg",
    inset: "-0.8% -1% -3.2% -1.04%",
    layers: [
      { x: 15.3, y: 14.53, w: 76.483, h: 11.81, src: "/home/mail-logo.png" },
      { x: 15.3, y: 33.65, w: 76.483, h: 16.523, src: "/home/mail-create.png" },
      { x: 15.3, y: 54.69, w: 76.483, h: 16.609, src: "/home/mail-inbox.png" },
      { x: 110.9, y: 33.65, w: 57.363, h: 9.976, shadow: [0.765, 1.912, "#1a120840"], src: "/home/mail-new.png" },
      { x: 110.9, y: 47.42, w: 57.363, h: 9.976, shadow: [0.765, 1.912, "#1a120840"], src: "/home/mail-process.png" },
      { x: 110.9, y: 61.19, w: 57.363, h: 9.976, shadow: [0.765, 1.912, "#1a120840"], src: "/home/mail-done.png" },
    ],
  },
  vencent: {
    w: 182.209,
    h: 111.81,
    paper: "/home/vencent-paper.svg",
    inset: "-0.63% -1.11% -2.93% -1.14%",
    layers: [
      { x: 16.56, y: 14.91, w: 99.387, h: 18.565, src: "/home/vencent-logo.png" },
      { x: 16.56, y: 42.24, w: 149.08, h: 17.464, src: "/home/vencent-search.png" },
      { x: 16.56, y: 68.74, w: 149.08, h: 23.914, src: "/home/vencent-tags.png" },
    ],
  },
  streamit: {
    w: 182.425,
    h: 105.615,
    paper: "/home/streamit-paper.svg",
    inset: "-0.91% -1.05% -3.55% -1.24%",
    layers: [
      { x: 20.16, y: 23.04, w: 142.1, h: 27.277, src: "/home/streamit-logo.png" },
      { x: 20.16, y: 63.37, w: 49.927, h: 16.285, src: "/home/streamit-play.png" },
      { x: 75.85, y: 63.37, w: 86.412, h: 16.316, src: "/home/streamit-add.png" },
    ],
  },
} satisfies Record<string, Artwork>;

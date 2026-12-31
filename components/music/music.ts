export type Artist = { name: string; href: string };

export type TopArtist = Artist & {
  picture: string;
  /** Torn logo, measured on a 270 px wide picture. `x` and `y` are its corner before rotating. */
  logo: {
    href: string;
    src: string;
    edge: string;
    paper: string;
    x: number;
    y: number;
    w: number;
    h: number;
    rotate: number;
    /** Gap between the white torn edge and the colored paper. */
    border: [x: number, y: number];
    /** Position of the logo on the paper: [x, y, width, height]. */
    art: [number, number, number, number];
  };
};

export type Song = {
  title: string;
  /** Japanese title, shown before the romanized one. */
  titleJa?: string;
  artists: Artist[];
  href: string;
  cover: string;
};

const artist = (name: string, id: string): Artist => ({
  name,
  href: `https://open.spotify.com/artist/${id}`,
});

const strayKids = artist("Stray Kids", "2dIgFjalVxs4ThymZ67YCE");
const chainsmokers = artist("The Chainsmokers", "69GGBxA162lTqCwzJG5jLp");
const maroon5 = artist("Maroon 5", "04gDigrS5kc9YWfZHwBETP");
const mgk = artist("mgk", "6TIYQ3jFPwQSRmorSezPxX");

const song = (
  title: string,
  artists: Artist | Artist[],
  id: string,
  cover: string,
  titleJa?: string,
): Song => ({
  title,
  titleJa,
  artists: [artists].flat(),
  href: `https://open.spotify.com/track/${id}`,
  cover: `/music/cover-${cover}.jpg`,
});

export const PLAYLIST_URL = "https://open.spotify.com/playlist/4ahijj1OlEkB3TOJ0cI5wA";

export const topArtists: TopArtist[] = [
  {
    ...strayKids,
    picture: "/home/picture-stray-kids-artist.png",
    logo: {
      href: "https://en.wikipedia.org/wiki/Stray_Kids",
      src: "/home/stray-kids-logo.png",
      edge: "/home/stray-kids-paper-edge.svg",
      paper: "/home/stray-kids-paper.svg",
      x: 24.01,
      y: 209.52,
      w: 253.92,
      h: 154.56,
      rotate: 3,
      border: [5.52, 5.52],
      art: [23.46, 12.59, 207, 129.375],
    },
  },
  {
    ...chainsmokers,
    picture: "/music/artist-the-chainsmokers.jpg",
    logo: {
      href: "https://en.wikipedia.org/wiki/The_Chainsmokers",
      src: "/music/logo-the-chainsmokers.png",
      edge: "/music/the-chainsmokers-paper-edge.svg",
      paper: "/music/the-chainsmokers-paper.svg",
      x: 2.56,
      y: 246.66,
      w: 280.6,
      h: 62.854,
      rotate: -2,
      border: [4.49, 4.49],
      art: [17.96, 24.2, 244.683, 14.447],
    },
  },
  {
    ...maroon5,
    picture: "/music/artist-maroon-5.jpg",
    logo: {
      href: "https://en.wikipedia.org/wiki/Maroon_5",
      src: "/music/logo-maroon-5.png",
      edge: "/music/maroon-5-paper-edge.svg",
      paper: "/music/maroon-5-paper.svg",
      x: -7.31,
      y: 229.71,
      w: 287.68,
      h: 96.72,
      rotate: 2,
      border: [4.96, 4.96],
      art: [26.04, 23.11, 235.6, 50.494],
    },
  },
  {
    ...mgk,
    picture: "/music/artist-mgk.jpg",
    logo: {
      href: "https://en.wikipedia.org/wiki/MGK",
      src: "/music/logo-mgk.png",
      edge: "/music/mgk-paper-edge.svg",
      paper: "/music/mgk-paper.svg",
      x: 45.29,
      y: 208.39,
      w: 240.8,
      h: 156.8,
      rotate: -3,
      border: [5.6, 5.6],
      art: [30.8, 19.26, 179.2, 118.272],
    },
  },
];

export const topSongs: Song[] = [
  song("SUIATSU", strayKids, "0LVSKHdywfPI3d1ZP5C723", "suiatsu"),
  song("RUN IT", strayKids, "2CGKPHslXh1Zy6JK2zu3Ud", "this-and-that"),
  song("This & That", strayKids, "7AN7dJCtHqbL7f76QGyraa", "this-and-that"),
  song("Y Que Fue?", artist("Don Miguelo", "1noWnd8QFQD9VLxWEeo4Zf"), "2wAmparvQdtQemzY9I8PKv", "y-que-fue"),
  song("Payphone", [maroon5, artist("Wiz Khalifa", "137W8MRPWKqSmrBGDBFSop")], "1ml03ZtwxEJJiEuIsjke7W", "payphone"),
  song("CINEMA (Lee Know & Seungmin)", strayKids, "2StQuhn6KdemQlwsvLgwBy", "cinema"),
  song("Stray Kids", strayKids, "08H8CT32rALUZvL8TE4ruD", "stray-kids"),
  song(
    "Takeaway",
    [chainsmokers, artist("ILLENIUM", "45eNHdiiabvmbp4erw26rg"), artist("Lennon Stella", "1cZQSpDsxgKIX2yW5OR9Ot")],
    "3g0mEQx3NTanacLseoP0Gw",
    "takeaway",
  ),
  song("Fix You", artist("Coldplay", "4gzpq5DPGxSnKTe4SA8HAU"), "7LVHVU3tWfcxj5aiPFEW4Q", "fix-you"),
  song("Otonoke", artist("Creepy Nuts", "0pWR7TsFhvSCnbmHDjWgrE"), "185mDjE865QpjA4MtzAzgs", "otonoke", "オトノケ"),
  song("FARMING", strayKids, "3oCdoI8Y9OZqnCgcB06qb2", "this-and-that"),
  song("Social Path", [strayKids, artist("LiSA", "0blbVefuxOGltDBa00dspv")], "3dxcr1h2eM5dgYeWjCQ41H", "social-path"),
  song("Wavin' Flag - Coca-Cola® Celebration Mix", artist("K'NAAN", "7pGyQZx9thVa8GxMBeXscB"), "4NZvhN4bENiMBxlxyHujlZ", "wavin-flag"),
  song("After You", strayKids, "2jI7hP57YyY8GoJ5OQTkj7", "this-and-that"),
  song("God’s Menu", strayKids, "4XPXrcpyNr30Km6aPiflJy", "gods-menu"),
  song("Do It", strayKids, "1KuNhOubescxn3xD6WNI7Q", "do-it"),
  song("MIROH", strayKids, "2sFWzfV3kqAwXEWM9BjzwH", "miroh"),
  song(
    "I Don't Wanna Wait",
    [artist("David Guetta", "1Cs0zKBU1kc0i8ypK3B9ai"), artist("OneRepublic", "5Pwc4xIPtQLFEnJriah9YJ")],
    "331l3xABO0HMr1Kkyh2LZq",
    "i-dont-wanna-wait",
  ),
  song("DIVINE", strayKids, "15nElWknZsgnSIfVihVCQf", "do-it"),
  song("Way Out", strayKids, "1xYlu6g9dSZCGDutJ3i4Lc", "this-and-that"),
];

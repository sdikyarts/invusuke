import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { collage as css, cx, k, Pic } from "@/components/collage/collage";
import { PLAYLIST_URL, topArtists, topSongs } from "./music";
import type { Song, TopArtist } from "./music";
import styles from "./music-card.module.css";

// Yusei Magic cut down to the characters in our Japanese titles. The full font adds 130 KB of CSS.
const yusei = localFont({
  src: "./yusei-title.woff2",
  display: "block",
  preload: false,
  adjustFontFallback: false,
});

const external = { target: "_blank", rel: "noopener" } as const;

function ArtistItem({ artist, rank }: { artist: TopArtist; rank: number }) {
  const { logo } = artist;
  const [bx, by] = logo.border;
  const [x, y, w, h] = logo.art;
  return (
    <li data-reveal className={styles.artist}>
      <a href={artist.href} {...external} className={styles.picture}>
        <Pic
          src={artist.picture}
          alt={`${artist.name} on Spotify`}
          priority
          w={270}
          h={270}
          style={{ borderRadius: k(8) }}
        />
      </a>
      <a
        href={logo.href}
        {...external}
        className={cx(css.shadow, "absolute")}
        style={{
          left: k(logo.x),
          top: k(logo.y),
          width: k(logo.w),
          height: k(logo.h),
          rotate: `${logo.rotate}deg`,
        }}
      >
        <Pic src={logo.edge} w={logo.w} h={logo.h} />
        <Pic src={logo.paper} x={bx} y={by} w={logo.w - 2 * bx} h={logo.h - 2 * by} />
        <Pic src={logo.src} alt={`${artist.name} on Wikipedia`} x={x} y={y} w={w} h={h} />
      </a>
      <span className={styles.rank}>{rank}</span>
    </li>
  );
}

function SongItem({ song, rank }: { song: Song; rank: number }) {
  return (
    <li data-reveal className={styles.song}>
      <a href={song.href} {...external} className={styles.track}>
        <span className={styles.cover}>
          <Image src={song.cover} alt="" fill sizes="(min-width: 1200px) 216px, 190px" className="object-cover" />
        </span>
        <span className={styles.title}>
          {rank}
          {"  "}
          {song.titleJa && (
            <>
              <span lang="ja" className={cx(yusei.className, styles.ja)}>
                {song.titleJa}
              </span>
              {" - "}
            </>
          )}
          {song.title}
        </span>
      </a>
      <p className={styles.by}>
        {song.artists.map((a, i) => (
          <Fragment key={a.href}>
            {i > 0 && ", "}
            <a href={a.href} {...external}>
              {a.name}
            </a>
          </Fragment>
        ))}
      </p>
    </li>
  );
}

/** Top artists and songs on one sheet. The compact one shows five songs and links to the rest. */
export function MusicCard({ compact }: { compact?: boolean }) {
  const songs = compact ? topSongs.slice(0, 5) : topSongs;
  return (
    <div className={cx(styles.card, compact ? styles.compact : styles.full)}>
      <h2 className={styles.heading}>Artists I played most</h2>
      <ol className={styles.artists}>
        {topArtists.map((artist, i) => (
          <ArtistItem key={artist.name} artist={artist} rank={i + 1} />
        ))}
      </ol>
      <h2 className={cx(styles.heading, styles.songsHeading)}>Songs I played most</h2>
      <ol className={styles.songs}>
        {songs.map((song, i) => (
          <SongItem key={song.href} song={song} rank={i + 1} />
        ))}
      </ol>
      <p className={styles.credit}>
        <span>Source: Spotify Wrapped 2026</span>
        <a href={PLAYLIST_URL} {...external} className={css.link}>
          Listen to my playlist
        </a>
        {compact && (
          <Link href="/music" className={css.link}>
            See the full list
          </Link>
        )}
      </p>
    </div>
  );
}

import type { Metadata } from "next";
import { Text } from "@/components/case-study/case-study";
import { Board, Section } from "@/components/collage/collage";
import type { Trio } from "@/components/collage/collage";
import { MusicCard } from "@/components/music/music-card";
import { PageEnd, PageIntro } from "@/components/page/page";
import { SiteMenu } from "@/components/site-menu";

export const metadata: Metadata = {
  title: "Music I played too much",
  description: "My top 4 artists and 20 songs of 2026, from Spotify Wrapped.",
};

const end: Trio = [2364.99, 1670.26, 3346.59];

export default function Music() {
  return (
    <Board>
      <SiteMenu />
      <main>
        <PageIntro title="Music I played too much" size={[42, 36, 32]} to={[311, 255, 297]}>
          <Text
            d={[84, 229]}
            t={[42, 195, 688]}
            p={[22, 215, 350]}
            size={[28, 26, 22]}
            className="text-muted"
          >
            My top 4 artists and 20 songs of 2026. It&apos;s mostly Stray Kids.
          </Text>
        </PageIntro>
        <Section from={[323, 265, 297]} to={end} label="Top artists and songs">
          <MusicCard />
        </Section>
      </main>
      <PageEnd y={end} to={[2465, 1748, 3408]} />
    </Board>
  );
}

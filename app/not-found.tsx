import type { Metadata } from "next";
import Link from "next/link";
import { Board, collage as css, cx } from "@/components/collage/collage";
import { SiteMenu } from "@/components/site-menu";
import { Waveform } from "@/components/waveform";
import page from "./not-found.module.css";

export const metadata: Metadata = { title: "404" };

export default function NotFound() {
  return (
    <Board>
      <SiteMenu />
      <main className={page.main}>
        <p className={page.code}>404</p>
        <h1 className={page.title}>This page is too quiet.</h1>
        <p className={page.note}>Skip looked for it and only found silence.</p>
        <Waveform
          size={[26, 18.2, 15]}
          strip={{
            d: [70, 470.06, 908.7, 224.63],
            t: [39.75, 471.08, 636.08, 157.23, 0.7],
            p: [13.86, 446.69, 345.3, 85.35, 0.38],
          }}
          cricket={{
            d: [545.85, 431.37, 305, 250],
            t: [372.85, 444, 213.5, 175, 0.7],
            p: [194.69, 432, 115.9, 95, 0.38],
          }}
        />
        <Link href="/" className={cx(css.link, page.home)}>
          Back to the homepage
        </Link>
        <Link href="/#projects" className={cx(css.link, page.projects)}>
          See what I’ve made
        </Link>
      </main>
    </Board>
  );
}

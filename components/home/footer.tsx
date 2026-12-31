import { collage as css, cx } from "@/components/collage/collage";
import { GITHUB_URL } from "@/lib/links";
import footer from "./footer.module.css";

export function Footer() {
  return (
    <footer className={cx(css.gutter, footer.footer)}>
      <div className={footer.inner}>
        <p className={footer.note}>
          I still have to go back to the half-finished ones.
        </p>
        <p className={footer.links}>
          <a href={GITHUB_URL} target="_blank" rel="noopener" className={css.link}>
            Find me on GitHub
          </a>
          <a href="#top" className={css.link}>
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}

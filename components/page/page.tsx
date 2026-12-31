import Link from "next/link";
import type { ReactNode } from "react";
import { Text } from "@/components/case-study/case-study";
import type { Spots } from "@/components/case-study/case-study";
import { collage as css, Section } from "@/components/collage/collage";
import type { Trio } from "@/components/collage/collage";

const small: Trio = [20.5, 19.5, 18];

/** Left edge of the text column in each frame. */
const left = ([d, t, p]: Trio): Spots => ({ d: [80, d], t: [40, t], p: [20, p] });

type Back = { href: string; label: string };

export const toHomepage: Back = { href: "/", label: "Back to the homepage" };
export const toProjects: Back = { href: "/#projects", label: "Back to all projects" };

/** Back link and page title. `to` is where the first section starts. */
export function PageIntro({
  back = toHomepage,
  backY = [101, 90, 73],
  title,
  titleY = [155, 138, 117],
  size,
  to,
  children,
}: {
  back?: Back;
  backY?: Trio;
  title: string;
  titleY?: Trio;
  size: Trio;
  to: Trio;
  children?: ReactNode;
}) {
  const at = left(titleY);
  return (
    <Section from={[0, 0, 0]} to={to} label="Introduction">
      <Text {...left(backY)} size={small}>
        <Link href={back.href} className={css.link}>
          {back.label}
        </Link>
      </Text>
      <Text as="h1" d={at.d} t={at.t} p={[20, titleY[2], 350]} size={size}>
        {title}
      </Text>
      {children}
    </Section>
  );
}

/** Closing links. `y` is their frame position, `to` is the height of the frame. */
export function PageEnd({
  back = toHomepage,
  y,
  to,
}: {
  back?: Back;
  y: Trio;
  to: Trio;
}) {
  return (
    <Section from={y} to={to} label="More pages">
      <Text {...left(y)} size={small}>
        <Link href={back.href} className={css.link}>
          {back.label}
        </Link>
      </Text>
      <Text d={[1268, y[0]]} t={[640, y[1]]} p={[289, y[2]]} size={small}>
        <a href="#top" className={css.link}>
          Back to top
        </a>
      </Text>
    </Section>
  );
}

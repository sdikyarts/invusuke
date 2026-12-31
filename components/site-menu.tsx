"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { collage as css, cx } from "@/components/collage/collage";
import { GITHUB_URL } from "@/lib/links";
import menu from "./site-menu.module.css";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#ui-ux", label: "UI/UX" },
  { href: "/about", label: "About" },
  { href: "/interests", label: "Interests" },
];

export function SiteMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  // The open menu is a phone layout, so growing past that size closes it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 640px)");
    const onChange = () => wide.matches && close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <header data-site-menu className={cx(css.gutter, menu.bar)}>
      <Link href="/" className={menu.brand}>
        invusuke
      </Link>
      <nav aria-label="Main" className={menu.links}>
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className={menu.toggle}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Menu
      </button>

      <dialog ref={dialog} aria-label="Menu" className={menu.dialog}>
        <div className={css.board}>
          <div className={css.canvas}>
            <div className={cx(css.gutter, menu.bar)}>
              <Link href="/" className={menu.brand} onClick={close}>
                invusuke
              </Link>
              <button type="button" className={menu.toggle} onClick={close}>
                Close
              </button>
            </div>
            <nav aria-label="Main" className={menu.list}>
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={close}>
                  {l.label}
                </Link>
              ))}
              <a className={cx(css.link, menu.github)} href={GITHUB_URL}>
                Find me on GitHub
              </a>
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  );
}

"use client";

import { useEffect, useRef } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Every piece under `node`, skipping the wrappers that only group them. */
function collect(node: Element, found: Element[] = []) {
  for (const el of node.children) {
    if (el.matches("header, dialog, script, style, [hidden]")) continue;
    const wrapper =
      !el.matches("[data-reveal]") &&
      (getComputedStyle(el).position !== "absolute" || el.querySelector("[data-reveal]")) &&
      (el.matches("main, section, footer") ||
        [...el.querySelectorAll("*")].some(
          (c) => c.matches("[data-reveal]") || getComputedStyle(c).position === "absolute",
        ));
    if (wrapper) collect(el, found);
    else found.push(el);
  }
  return found;
}

/**
 * Brings every piece of a page to life. Pieces wait in their starting position while they are
 * off screen and glide in when they scroll into view, every time they come back. They stay solid
 * the whole time, because fading while scrolling looks like blinking. Papers on screen keep
 * swaying (see data-sway in collage.module.css). Only transforms change.
 */
export function Reveal() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = marker.current?.parentElement;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pieces = collect(root);
    const waiting = new Map<Element, Animation>();
    const running = new Set<Animation>();

    const track = (el: Element, animation: Animation) => {
      running.add(animation);
      animation.onfinish = () => {
        running.delete(animation);
        if (el.matches("[data-reveal]")) el.setAttribute("data-sway", "");
      };
    };

    /** Moves an off screen piece to its starting position and holds it there. */
    const prepare = (el: Element, order: number) => {
      if (waiting.has(el)) return;
      el.removeAttribute("data-sway");
      const style = getComputedStyle(el);
      if (style.display === "none") return;
      const [x, y = "0px"] = style.translate === "none" ? ["0px"] : style.translate.split(" ");
      const tilt = parseFloat(style.rotate) || 0;
      const paper = el.matches("[data-reveal]");
      const animation = el.animate(
        [
          {
            translate: `${x} calc(${y} + ${paper ? 60 : 30}px)`,
            rotate: `${tilt + (paper ? (order % 2 ? 5 : -5) : 0)}deg`,
            scale: paper ? 0.92 : 1,
          },
          { translate: `${x} ${y}`, rotate: `${tilt}deg`, scale: 1 },
        ],
        { duration: 700, easing: EASE, fill: "backwards" },
      );
      animation.pause();
      waiting.set(el, animation);
    };

    /** The first screen is already visible, so it only wiggles from where it is. */
    const wiggle = (el: Element, order: number) => {
      if (!el.matches("[data-reveal]")) return;
      const tilt = parseFloat(getComputedStyle(el).rotate) || 0;
      const by = order % 2 ? 2.5 : -2.5;
      const animation = el.animate(
        [tilt, tilt + by, tilt - by / 2, tilt].map((r) => ({ rotate: `${r}deg` })),
        { duration: 900, delay: Math.min(order, 8) * 60, easing: "ease-in-out" },
      );
      track(el, animation);
    };

    const enter = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }, i) => {
        // Swaying stops while a paper is out of sight.
        if (!isIntersecting) return target.removeAttribute("data-sway");
        const animation = waiting.get(target);
        if (!animation) {
          const moving = target.getAnimations().some((a) => running.has(a));
          if (!moving && target.matches("[data-reveal]")) target.setAttribute("data-sway", "");
          return;
        }
        waiting.delete(target);
        animation.effect?.updateTiming({ delay: Math.min(i, 5) * 40 });
        animation.play();
        track(target, animation);
      });
    });
    // Half a screen of margin keeps small scrolls back and forth from replaying anything.
    let first = true;
    const leave = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }, i) => {
          if (!isIntersecting) prepare(target, i);
          else if (first && target.getBoundingClientRect().top < innerHeight) wiggle(target, i);
        });
        first = false;
      },
      { rootMargin: "50%" },
    );
    pieces.forEach((el) => {
      leave.observe(el);
      enter.observe(el);
    });

    const showAll = () => waiting.forEach((a) => a.finish());
    window.addEventListener("beforeprint", showAll);

    return () => {
      window.removeEventListener("beforeprint", showAll);
      enter.disconnect();
      leave.disconnect();
      waiting.forEach((a) => a.cancel());
      running.forEach((a) => a.cancel());
      pieces.forEach((el) => el.removeAttribute("data-sway"));
    };
  }, []);

  return <span ref={marker} hidden />;
}

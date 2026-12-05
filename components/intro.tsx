"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

declare global {
  interface Window {
    __ttIntroDone?: boolean;
  }
}

function announceDone() {
  if (window.__ttIntroDone) return;
  window.__ttIntroDone = true;
  document.documentElement.dataset.intro = "done";
  window.dispatchEvent(new Event("tt:intro-done"));
}

export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.__ttIntroDone) {
      announceDone();
      el.style.display = "none";
      return;
    }
    document.documentElement.dataset.intro = "playing";

    const q = gsap.utils.selector(el);
    const counter = q(".intro__count")[0] as HTMLElement;
    const count = { v: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => setGone(true),
      });
      tl.from(q(".intro__grid"), { opacity: 0, duration: 0.8 }, 0)
        .from(q(".cross"), { scale: 0, rotate: -90, duration: 0.8, stagger: 0.06 }, 0)
        .from(q(".intro__meta > *"), { opacity: 0, y: -8, duration: 0.6, stagger: 0.08 }, 0.1)
        .to(
          count,
          {
            v: 100,
            duration: 1.9,
            ease: "power2.inOut",
            onUpdate: () => {
              counter.textContent = `${String(Math.round(count.v)).padStart(3, "0")}%`;
            },
          },
          0.1,
        )
        .fromTo(
          q(".intro__logo"),
          { clipPath: "inset(50% 0% 50% 0%)", filter: "blur(14px) brightness(2.2)", scale: 1.12 },
          { clipPath: "inset(0% 0% 0% 0%)", filter: "blur(0px) brightness(1)", scale: 1, duration: 1.5, ease: "expo.inOut" },
          0.15,
        )
        .from(q(".intro__rule"), { scaleX: 0, duration: 1.1, ease: "power3.inOut" }, 0.9)
        .from(q(".intro__tag i"), { scaleX: 0, duration: 0.7, ease: "power3.out" }, 1.05)
        .from(q(".intro__tag .label"), { opacity: 0, duration: 0.5 }, 1.35)
        .from(q(".intro__skip"), { opacity: 0, duration: 0.6 }, 0.8)
        .addLabel("exit", 2.5)
        .to(q(".intro__title, .intro__meta, .intro__skip"), { opacity: 0, y: -24, duration: 0.45, ease: "power2.in" }, "exit")
        .add(announceDone, "exit+=0.25")
        .to(
          q(".intro__sheet"),
          { rotateX: -88, yPercent: -12, duration: 1.15, ease: "expo.inOut" },
          "exit+=0.1",
        )
        .to(q(".intro__sheet"), { opacity: 0, duration: 0.35, ease: "none" }, "exit+=0.9");

      const skip = () => {
        if (tl.time() < tl.labels.exit) tl.seek("exit");
      };
      el.addEventListener("click", skip);
      window.addEventListener("keydown", skip, { once: true });
    }, el);

    return () => ctx.revert();
  }, []);

  if (gone) return null;

  return (
    <div className="intro" ref={root} role="presentation">
      <div className="intro__sheet">
        <div className="intro__grid" />
        <span className="cross intro__cross--tl" />
        <span className="cross intro__cross--tr" />
        <span className="cross intro__cross--bl" />
        <span className="cross intro__cross--br" />
        <div className="intro__meta label">
          <span>Team Transformers · Shivansh Sharma</span>
          <span className="intro__count tabular">000%</span>
        </div>
        <div className="intro__title" aria-label="Team Transformers">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="intro__logo" src="/brand/logo.webp" alt="" width={768} height={908} />
          <div className="intro__rule" />
          <div className="intro__tags">
            <span className="intro__tag intro__tag--l">
              <i />
              <span className="label">Fat → Fit</span>
            </span>
            <span className="intro__tag intro__tag--r">
              <i />
              <span className="label">Skinny → Beast</span>
            </span>
          </div>
        </div>
        <span className="intro__skip label">Tap to skip</span>
      </div>
    </div>
  );
}

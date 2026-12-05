"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site, whatsappLink } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./bits";
import { scrollToTarget } from "./smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/** The four programs, pinned around the logo like labels on a chart plate. */
const callouts = [
  { id: "consultation", letter: "A", name: "1-on-1 Consultation", x: 30, y: 30, side: "l" },
  { id: "fat-to-fit", letter: "B", name: "Fat to Fit", x: 24, y: 66, side: "l" },
  { id: "skinny-to-beast", letter: "C", name: "Skinny to Beast", x: 70, y: 30, side: "r" },
  { id: "competition-prep", letter: "D", name: "Competition Prep", x: 76, y: 66, side: "r" },
] as const;

const LOGO_W = 768;
const LOGO_H = 908;

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const leadersRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  /* size the logo plate to the stage */
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    if (!stage || !tilt) return;
    const measure = () => {
      // phones: let the logo run edge to edge of the screen
      const maxW = window.innerWidth <= 640 ? document.documentElement.clientWidth : stage.clientWidth * 0.86;
      let h = Math.min(stage.clientHeight * 0.98, 760);
      let w = (h * LOGO_W) / LOGO_H;
      if (w > maxW) {
        w = maxW;
        h = (w * LOGO_H) / LOGO_W;
      }
      tilt.style.width = `${w}px`;
      tilt.style.height = `${h}px`;
      setSize({ w, h });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  /* entrance after the intro, pointer tilt, scroll tip-back */
  useEffect(() => {
    const tilt = tiltRef.current;
    const stage = stageRef.current;
    const scroller = scrollRef.current;
    const leaders = leadersRef.current;
    if (!tilt || !stage || !scroller || !leaders) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const head = headRef.current?.children ?? [];
    const foot = footRef.current?.children ?? [];

    if (reduce) {
      leaders.dataset.show = "1";
      return;
    }

    gsap.set(tilt, { rotationX: 62, z: -420, opacity: 0, transformPerspective: 1600 });
    gsap.set([head, foot], { opacity: 0, y: 20 });

    const play = () => {
      gsap.to(tilt, {
        rotationX: 0,
        z: 0,
        opacity: 1,
        duration: 1.8,
        ease: "expo.out",
        onComplete: () => {
          leaders.dataset.show = "1";
          leaders.querySelectorAll<SVGPathElement>("path").forEach((p) => {
            const len = p.getTotalLength();
            gsap.fromTo(
              p,
              { strokeDasharray: len, strokeDashoffset: len },
              { strokeDashoffset: 0, duration: 0.9, ease: "power3.inOut" },
            );
          });
        },
      });
      gsap.to(head, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.3 });
      gsap.to(foot, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.7 });
    };
    if (window.__ttIntroDone) play();
    else window.addEventListener("tt:intro-done", play, { once: true });

    const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.9, ease: "power3.out" });
    const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.9, ease: "power3.out" });
    const glow = glowRef.current;
    const gx = glow ? gsap.quickTo(glow, "x", { duration: 1.2, ease: "power3.out" }) : null;
    const gy = glow ? gsap.quickTo(glow, "y", { duration: 1.2, ease: "power3.out" }) : null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      rx(-py * 12);
      ry(px * 16);
      gx?.(-px * 60);
      gy?.(-py * 60);
      tilt.style.setProperty("--sheen", `${50 + px * 90}%`);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
      gx?.(0);
      gy?.(0);
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);

    const tip = gsap.to(scroller, {
      rotationX: 24,
      scale: 0.82,
      yPercent: 10,
      ease: "none",
      scrollTrigger: { trigger: stage, start: "top top", end: "bottom top", scrub: true },
    });

    return () => {
      window.removeEventListener("tt:intro-done", play);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      tip.scrollTrigger?.kill();
      tip.kill();
    };
  }, []);

  const gap = 110;
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToTarget(`#${id}`);
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 className="visually-hidden" id="hero-title">
        Team Transformers: coaching by {site.coach}
      </h1>

      <div className="hero__head" ref={headRef}>
        <div className="hero__who label">
          <strong>{site.coach}</strong>
          <span>UIBFF Pro Card · Level 2 certified coach</span>
        </div>
        <div className="hero__plate label">
          <strong>Bodybuilding coaching</strong>
          <span>Jalandhar · Online across India</span>
        </div>
      </div>

      <div className="hero__stage" ref={stageRef}>
        <div className="hero__glow" ref={glowRef} aria-hidden="true" />
        <div className="hero__scroll" ref={scrollRef}>
          <div className="logo3d" ref={tiltRef}>
            <div className="logo3d__plate">
              <Image
                src="/brand/logo.webp"
                alt="Team Transformers logo"
                fill
                sizes="(max-width: 700px) 86vw, 640px"
                preload
                draggable={false}
              />
              <span className="logo3d__sheen" aria-hidden="true" />
            </div>

            <div className="leaders hero__leaders" ref={leadersRef}>
              {size.w > 0 && (
                <svg aria-hidden="true">
                  {callouts.map((c, i) => {
                    const ax = (c.x / 100) * size.w;
                    const ay = (c.y / 100) * size.h;
                    const edge = c.side === "l" ? -gap + 4 : size.w + gap - 4;
                    return (
                      <g key={c.id} style={{ "--i": i } as React.CSSProperties}>
                        <path className="halo" d={`M${ax},${ay} L${edge},${ay}`} />
                        <path d={`M${ax},${ay} L${edge},${ay}`} />
                        <circle className="ring-dot" cx={ax} cy={ay} r={8} />
                        <circle className="dot" cx={ax} cy={ay} r={4} />
                      </g>
                    );
                  })}
                </svg>
              )}
              {callouts.map((c, i) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  onClick={go(c.id)}
                  className="leader-label leader-link"
                  data-side={c.side}
                  style={
                    {
                      ...(c.side === "l" ? { right: `calc(100% + ${gap}px)` } : { left: `calc(100% + ${gap}px)` }),
                      top: `${c.y}%`,
                      "--i": i,
                    } as unknown as React.CSSProperties
                  }
                >
                  <span className="label">Program {c.letter}</span>
                  <span className="leader-link__name">{c.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hero__foot" ref={footRef}>
        <div className="legend">
          <span className="cross" style={{ top: -9, left: -9 }} />
          <span className="legend__tab label">Legend · Plate I</span>
          <p>
            Coaching from {site.coach}, UIBFF Pro Card physique athlete. Lose the fat, put on size, or get
            stage-ready.
          </p>
          <div className="plate__cta">
            <a
              className="btn hero__wa"
              href={whatsappLink("Hi! I found Team Transformers and want to know more about coaching.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Message on WhatsApp
            </a>
            <a className="textlink hero__see" href="#programs" onClick={go("programs")}>
              See the programs
            </a>
            {/* phones: the programs button takes the red slot */}
            <a className="btn hero__see-btn" href="#programs" onClick={go("programs")}>
              See the programs
              <ArrowIcon />
            </a>
          </div>
        </div>

        <ul className="hero__programs" aria-label="Programs">
          {callouts.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} onClick={go(c.id)}>
                <span className="label">{c.letter}</span>
                {c.name}
              </a>
            </li>
          ))}
        </ul>

        <a className="hero__cue label" href="#specimen" onClick={go("specimen")}>
          Meet the coach
          <span aria-hidden="true" className="hero__cue-line" />
        </a>
      </div>
    </section>
  );
}

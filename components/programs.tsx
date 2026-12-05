"use client";

import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { programs, whatsappLink, type Program } from "@/lib/site";
import { Ph, WhatsAppIcon } from "./bits";

gsap.registerPlugin(ScrollTrigger);

function PhaseTape({ phases }: { phases: NonNullable<Program["phases"]> }) {
  const [i, setI] = useState(0);
  const id = useId();
  const max = phases.list.length - 1;
  const phase = phases.list[i];
  const readRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!readRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(readRef.current.children, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "expo.out", stagger: 0.05 });
  }, [i]);

  return (
    <div className="phases">
      <div className="phases__top label">
        <label htmlFor={id}>{phases.control}</label>
        <span className="phases__step tabular">
          {i + 1} / {phases.list.length}
        </span>
      </div>
      <div className="tape" style={{ "--p": (i + 0.5) / phases.list.length } as React.CSSProperties}>
        <div className="tape__ruler">
          <div className="tape__fill" />
        </div>
        <div className="tape__ticks" aria-hidden="true">
          {phases.list.map((p, k) => (
            <span key={p.name} data-on={k <= i}>
              {p.name}
            </span>
          ))}
        </div>
        <input
          id={id}
          type="range"
          min={0}
          max={max}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-valuetext={`${phase.name}: ${phase.detail}`}
        />
      </div>
      <div className="phase-read" ref={readRef} aria-live="polite">
        <span className="phase-read__name display">{phase.name}</span>
        <p className="phase-read__detail">{phase.detail}</p>
      </div>
    </div>
  );
}

function Plate({ p }: { p: Program }) {
  const [pick, setPick] = useState(p.options?.[0] ?? "");
  const message = pick ? `${p.message} Duration: ${pick}.` : p.message;

  return (
    <li className="plate" id={p.id}>
      <span className="plate__letter display" aria-hidden="true">
        {p.letter}
      </span>
      <div className="plate__main">
        <h3 className="plate__name display">{p.name}</h3>
        <p className="plate__line">{p.line}</p>
        <p className="plate__for">{p.forWho}</p>
        <dl className="plate__facts">
          <div>
            <dt className="label">Duration</dt>
            <dd>
              {p.options ? (
                <span className="durations" role="radiogroup" aria-label={`${p.name} duration`}>
                  {p.options.map((o) => (
                    <label key={o} className="durations__opt">
                      <input
                        type="radio"
                        name={`${p.id}-duration`}
                        value={o}
                        checked={pick === o}
                        onChange={() => setPick(o)}
                      />
                      <span>{o}</span>
                    </label>
                  ))}
                </span>
              ) : (
                <Ph text={p.duration} />
              )}
            </dd>
          </div>
          <div>
            <dt className="label">Where</dt>
            <dd>{p.where}</dd>
          </div>
          <div>
            <dt className="label">Fee</dt>
            <dd>
              <Ph text="[₹ on request]" />
            </dd>
          </div>
        </dl>
        <div className="plate__cta">
          <a className="btn" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Start {p.name}
            {pick && <span className="btn__note">· {pick}</span>}
          </a>
        </div>
      </div>
      <div className="plate__side">
        {p.phases && <PhaseTape phases={p.phases} />}
        <ul className="includes" aria-label={`${p.name} includes`}>
          {p.includes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Programs() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".plate").forEach((plate) => {
        gsap.from(plate.querySelector(".plate__letter"), {
          xPercent: -30,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: plate, start: "top 78%" },
        });
        gsap.from(plate.querySelectorAll(".plate__main > *, .plate__side > *"), {
          y: 28,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: plate, start: "top 78%" },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section programs" id="programs" ref={root} aria-labelledby="programs-title">
      <div className="section__inner">
        <div className="section__head">
          <h2 className="section__title display" id="programs-title">
            Pick your plate
          </h2>
        </div>

        <ol className="plates">
          {programs.map((p) => (
            <Plate key={p.id} p={p} />
          ))}
        </ol>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bio, portrait, portraitAlt, profile, record } from "@/lib/site";
import { Ph } from "./bits";

gsap.registerPlugin(ScrollTrigger);

export function Specimen({ hasPortrait }: { hasPortrait: boolean }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".data__row i", {
        scaleX: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: { trigger: ".data", start: "top 80%" },
      });
      gsap.from(".record__n", {
        yPercent: 60,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".record", start: "top 80%" },
      });
      gsap.fromTo(
        ".portrait__frame",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".portrait", start: "top 75%" },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section specimen" id="specimen" ref={root} aria-labelledby="specimen-title">
      <div className="section__inner">
        <div className="section__head">
          <h2 className="section__title display" id="specimen-title">
            The specimen
          </h2>
          <p className="section__note">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="tt-landmark" src="/brand/emblem.png" alt="" width={26} height={22} />
            UIBFF Pro Card holder. Before he coaches a body, he builds his own. This is the record.
          </p>
        </div>

        <div className="specimen__body">
          <figure className="portrait" style={{ margin: 0 }}>
            <span className="cross cross--tl" />
            <span className="cross cross--br" />
            <div className="portrait__frame">
              {hasPortrait ? (
                <Image src={portrait} alt={portraitAlt} fill sizes="(max-width: 900px) 90vw, 40vw" />
              ) : (
                <div className="fig__empty">
                  <span className="fig__empty-num display">00</span>
                  <span className="fig__empty-note">
                    Portrait. Add photo:
                    <br />
                    <code>public{portrait}</code>
                  </span>
                </div>
              )}
            </div>
            <figcaption className="portrait__cap label">
              <span>Fig. 00</span>
              <span>On stage, competitor 110</span>
            </figcaption>
          </figure>

          <div>
            <div className="bio">
              {bio.map((p, i) => (
                <p key={i}>
                  <Ph text={p} />
                </p>
              ))}
            </div>

            <div className="data">
              <h3 className="label">Profile</h3>
              <dl>
                {profile.map((m) => (
                  <div className="data__row" key={m.label}>
                    <dt>{m.label}</dt>
                    <i aria-hidden="true" />
                    <dd className="tabular">
                      <Ph text={m.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="record">
              <h3 className="label">On stage</h3>
              <ol>
                {record.map((r) => (
                  <li key={r.year}>
                    <span className="record__n display tabular">{r.year}</span>
                    <ul className="record__results">
                      {r.results.map((x) => (
                        <li key={x.title}>
                          <div className="record__t">{x.title}</div>
                          <div className="record__d">{x.detail}</div>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./bits";
import { scrollToTarget } from "./smooth-scroll";

const links = [
  { href: "#top", label: "Home" },
  { href: "#specimen", label: "The coach" },
  { href: "#programs", label: "Programs" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="nav" data-solid={solid} aria-label="Main">
      <a
        className="mark"
        aria-label="Team Transformers, back to top"
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          scrollToTarget("#top");
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mark__logo" src="/brand/emblem.png" alt="" width={46} height={40} />
        <span className="mark__text">Team Transformers</span>
      </a>
      <ul className="nav__links">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(l.href);
              }}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a className="btn" href={whatsappLink("Hi! I want to know more about Team Transformers coaching.")} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        WhatsApp
      </a>
    </nav>
  );
}

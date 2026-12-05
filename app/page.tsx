import { existsSync } from "node:fs";
import path from "node:path";
import { Ph, WhatsAppIcon } from "@/components/bits";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { Nav } from "@/components/nav";
import { Programs } from "@/components/programs";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Specimen } from "@/components/specimen";
import { portrait, site, whatsappLink } from "@/lib/site";

const inPublic = (src: string) => existsSync(path.join(process.cwd(), "public", src));

export default function Home() {
  const year = 2026;

  return (
    <>
      <SmoothScroll />
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Specimen hasPortrait={inPublic(portrait)} />
        <Programs />

        <section className="close" aria-labelledby="close-title">
          <div className="section__inner">
            <h2 className="close__title display" id="close-title">
              Your figure is next
            </h2>
            <div className="close__row">
              <p>
                Losing fat, building size or stepping on stage: whatever your goal, I&apos;ll be in your corner
                until you reach it. Send me a message and let&apos;s start today.
              </p>
              <a
                className="btn"
                href={whatsappLink("Hi! I'm ready to start with Team Transformers. Here's where I'm starting from:")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Message on WhatsApp
              </a>
            </div>
            <footer className="footer label">
              <span className="footer__brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/emblem.png" alt="" width={34} height={29} />
                © {year} {site.name}
              </span>
              {site.instagram ? (
                <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">
                  Instagram @{site.instagram}
                </a>
              ) : (
                <span>
                  Instagram <Ph text="[@handle]" />
                </span>
              )}
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}

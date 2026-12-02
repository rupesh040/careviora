"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Albert_Sans, Source_Serif_4 } from "next/font/google";
import contentJson from "@/data/content.json";
import type { ContentData } from "@/data/type";

const sans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const content = contentJson as ContentData;
const bannerData = content.NexOilGas.sections.Banner.variants.NexOilGasBanner1;

const HERO_CSS = `
.hb-root {
  --u: calc(min(100vw, 1505px) / 1505);
}

@media (min-width: 768px) {
  .hb-root .hb-stage {
    min-height: calc(796 * var(--u));
  }
  .hb-root .hb-content {
    align-items: flex-start;
    padding-top: calc(114 * var(--u));
    padding-bottom: 0;
    padding-right: 0;
    padding-left: max(0px, calc(82 * var(--u) - max(0px, (100vw - 1280px) / 2)));
  }
  .hb-root .hb-rule {
    width: calc(78 * var(--u));
    height: max(3px, calc(5 * var(--u)));
    margin-bottom: calc(19 * var(--u));
  }
  .hb-root .hb-eyebrow {
    font-size: max(20px, calc(36 * var(--u)));
    line-height: 1.2;
  }
  .hb-root .hb-title {
    margin-top: calc(11.5 * var(--u));
    font-size: max(34px, calc(70 * var(--u)));
    line-height: 1.13;
    letter-spacing: -0.01em;
  }
  .hb-root .hb-desc {
    margin-top: calc(13 * var(--u));
    max-width: calc(650 * var(--u));
    font-size: max(15px, calc(23 * var(--u)));
    line-height: 1.6;
  }
  .hb-root .hb-cta-wrap {
    margin-top: calc(36 * var(--u));
    margin-left: calc(9 * var(--u));
  }
  .hb-root .hb-cta {
    gap: calc(12 * var(--u));
    min-height: max(46px, calc(77 * var(--u)));
    padding: 0 calc(36 * var(--u)) 0 calc(25 * var(--u));
    border-radius: max(5px, calc(7 * var(--u)));
    font-size: max(15px, calc(27 * var(--u)));
    letter-spacing: 0.005em;
  }
  .hb-root .hb-icon {
    width: max(34px, calc(76 * var(--u)));
    height: max(34px, calc(76 * var(--u)));
  }
  .hb-root .hb-wave {
    height: calc(130 * var(--u));
  }
}

@keyframes hb-up {
  from { opacity: 0; transform: translateY(18px); filter: blur(3px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}
@keyframes hb-line {
  from { transform: translateY(105%); }
  to { transform: translateY(0); }
}
@keyframes hb-bar {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@keyframes hb-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes hb-zoom {
  from { transform: scale(1.06); }
  to { transform: scale(1); }
}
@keyframes hb-wave-in {
  from { opacity: 0; transform: translateY(38%); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes hb-drift {
  from { transform: translateY(0); }
  to { transform: translateY(-2.5%); }
}

.hb-up {
  animation: hb-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) backwards;
}
.hb-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.12em;
  margin-bottom: -0.12em;
}
.hb-line-in {
  display: block;
  animation: hb-line 1s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) backwards;
}
.hb-bar {
  transform-origin: left center;
  animation: hb-bar 0.8s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) backwards;
}
.hb-image {
  animation: hb-fade 1s ease-out 0.05s backwards;
}
.hb-zoom {
  animation: hb-zoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}
.hb-wave-a,
.hb-wave-b {
  transform-box: fill-box;
  transform-origin: center bottom;
}
.hb-wave-a {
  animation:
    hb-wave-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.45s backwards,
    hb-drift 9s ease-in-out 1.8s infinite alternate;
}
.hb-wave-b {
  animation:
    hb-wave-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.6s backwards,
    hb-drift 11s ease-in-out 2s infinite alternate-reverse;
}
.hb-sheen {
  background: linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.26) 50%, transparent 70%);
}

@media (prefers-reduced-motion: reduce) {
  .hb-up,
  .hb-line-in,
  .hb-bar,
  .hb-image,
  .hb-zoom,
  .hb-wave-a,
  .hb-wave-b {
    animation: none;
  }
}
`;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function CareHandHeartIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className="hb-icon h-6 w-6 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105"
    >
      <path
        d="M17.5 14.5C15.1 12.6 13.5 11.1 13.5 8.9C13.5 7.3 14.7 6 16.3 6C17.2 6 18 6.4 18.5 7.1C19 6.4 19.8 6 20.7 6C22.3 6 23.5 7.3 23.5 8.9C23.5 11.1 21.9 12.6 19.5 14.5L18.5 15.3L17.5 14.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 19.5H7.5V26.5H4.5V19.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 20.3L11.2 18.4C12.3 17.8 13.6 17.7 14.8 18.1L19.4 19.6C20.2 19.9 20.7 20.7 20.5 21.5C20.3 22.3 19.5 22.8 18.7 22.6L14.2 21.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.3 21.7L24.9 19.6C25.8 19.2 26.8 19.6 27.2 20.5C27.6 21.4 27.1 22.4 26.2 22.8L18.5 26.2C17.4 26.7 16.2 26.7 15 26.4L7.5 24.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroBanner() {
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = Math.min(window.scrollY, 420);
      if (imageRef.current) {
        imageRef.current.style.transform = `translate3d(0, ${offset * 0.07}px, 0) scale(${1 + (offset / 420) * 0.08})`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(0, ${offset * 0.05}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="home"
      aria-label={bannerData.eyebrow}
      className={`hb-root ${sans.className} relative w-full scroll-mt-24 overflow-hidden bg-white`}
    >
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />

      <div className="hb-stage relative mx-auto flex w-full flex-col-reverse md:block">
        <div className="hb-image pointer-events-none relative h-[300px] w-full overflow-hidden sm:h-[380px] md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[74%] lg:w-[70%]">
          <div
            ref={imageRef}
            className="absolute inset-0 will-change-transform"
            style={{ transformOrigin: "50% 100%" }}
          >
            <div className="hb-zoom absolute inset-0">
              <Image
                src={bannerData.image}
                alt={bannerData.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 72vw"
                className="object-cover object-[72%_center] md:object-right"
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 md:hidden"
            style={{
              background:
                "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.75) 18%, rgba(255,255,255,0) 42%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, #ffffff 0%, #ffffff 12%, rgba(255,255,255,0.92) 24%, rgba(255,255,255,0.52) 38%, rgba(255,255,255,0) 54%)",
            }}
          />
        </div>

        <div className="hb-content relative z-10 mx-auto flex w-full max-w-[1280px] items-center px-6 py-10 sm:px-10 sm:py-14 md:py-18 lg:px-12">
          <div ref={contentRef} className="max-w-[520px] will-change-transform md:max-w-none">
            <span
              className="hb-bar hb-rule mb-3.5 block h-[3.5px] w-10 rounded-full bg-[#F47B1B]"
              style={delay(60)}
            />

            <p
              className={`hb-up hb-eyebrow ${serif.className} text-[20px] font-bold leading-snug tracking-[-0.01em] text-[#0D4D23] sm:text-[23px]`}
              style={delay(140)}
            >
              {bannerData.eyebrow}
            </p>

            <h1
              className={`hb-title ${serif.className} mt-1.5 text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0D4D23] sm:text-[46px]`}
            >
              <span className="hb-line">
                <span className="hb-line-in" style={delay(220)}>
                  {bannerData.headingPart1}
                </span>
              </span>
              <span className="hb-line">
                <span className="hb-line-in" style={delay(310)}>
                  {bannerData.headingPart2}{" "}
                  <span className="text-[#F47B1B]">
                    {bannerData.headingHighlight}
                  </span>
                </span>
              </span>
            </h1>

            <p
              className="hb-up hb-desc mt-4 max-w-[435px] text-[15px] font-normal leading-[1.6] text-[#52525b] sm:text-[15.5px]"
              style={delay(420)}
            >
              {bannerData.description}
            </p>

            <div className="hb-up hb-cta-wrap mt-7" style={delay(520)}>
              <Link
                href={bannerData.buttonHref}
                className="hb-cta group relative inline-flex items-center gap-3 overflow-hidden rounded-[6px] bg-[#0D5325] px-6 py-3.5 text-[15.5px] font-medium tracking-[0.01em] text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#0a431d] hover:shadow-[0_12px_24px_-6px_rgba(13,83,37,0.45)] active:translate-y-0 active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="hb-sheen pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
                />
                <CareHandHeartIcon />
                <span className="relative">{bannerData.buttonText}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="hb-wave pointer-events-none absolute bottom-0 left-0 z-20 h-[56px] w-full sm:h-[76px]"
      >
        <path
          className="hb-wave-a"
          d="M0 32 C165 6 335 38 505 88 C605 112 695 118 735 120 L0 120 Z"
          fill="#F47B1B"
        />
        <path
          className="hb-wave-b"
          d="M0 44 C162 20 330 52 496 98 C595 115 660 119 735 120 L0 120 Z"
          fill="#0D5E2A"
        />
      </svg>
    </section>
  );
}
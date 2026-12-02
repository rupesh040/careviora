"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import contentJson from "@/data/content.json";
import type { ContentData, SupportMissionIconName } from "@/data/type";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const content = contentJson as ContentData;
const missionData =
  content.NexOilGas.sections.SupportMission.variants.NexOilGasSupportMission1;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = "transition-[opacity,transform,translate,scale,rotate]";

const MISSION_CSS = `
@keyframes mission-sheen {
  0% { transform: translateX(-130%) skewX(-18deg); }
  100% { transform: translateX(330%) skewX(-18deg); }
}
@keyframes mission-breathe {
  from { transform: scaleY(1); }
  to { transform: scaleY(1.03); }
}
.mission-sheen {
  animation: mission-sheen 1.3s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.mission-breathe-r,
.mission-breathe-l {
  transform-box: fill-box;
  animation: mission-breathe 9s ease-in-out infinite alternate;
}
.mission-breathe-r {
  transform-origin: 100% 100%;
}
.mission-breathe-l {
  transform-origin: 0% 100%;
  animation-duration: 11s;
}
@media (prefers-reduced-motion: reduce) {
  .mission-sheen {
    display: none;
  }
  .mission-breathe-r,
  .mission-breathe-l {
    animation: none;
  }
}
`;

function HandsHeartEmblem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 58"
      fill="none"
      className="h-[46px] w-[57px] shrink-0 sm:h-[52px] sm:w-[64px] lg:h-[56px] lg:w-[69px] xl:h-[62px] xl:w-[75px]"
    >
      <defs>
        <g
          id="mission-hand"
          stroke="#14702F"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 35C4 48 12 56 24 56.5H30C32.5 56.5 33.5 53.5 31.5 52.2L25 48.5" />
          <path d="M4 35V30.5C4 28.4 7.2 28.4 7.2 30.5V37.5" />
          <path d="M7.2 34V27.5C7.2 25.4 10.4 25.4 10.4 27.5V37.5" />
          <path d="M10.4 35V29C10.4 27 13.6 27 13.6 29V40" />
        </g>
      </defs>
      <path
        d="M36 28C36 28 19 19 19 10.5C19 6 22.5 3 26.5 3C30.5 3 34 5 36 8C38 5 41.5 3 45.5 3C49.5 3 53 6 53 10.5C53 19 36 28 36 28Z"
        stroke="#F68A1E"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <use href="#mission-hand" />
      <use href="#mission-hand" transform="translate(72 0) scale(-1 1)" />
    </svg>
  );
}

function PillarOutlineIcon({ icon }: { icon: SupportMissionIconName }) {
  const iconClass =
    "h-6 w-6 transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100 xl:h-7 xl:w-7";

  switch (icon) {
    case "GraduationCap":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className={iconClass}
        >
          <path
            d="M14 6L3.5 11.2L14 16.4L24.5 11.2L14 6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 13.4V19C7.5 20.9 10.4 22.5 14 22.5C17.6 22.5 20.5 20.9 20.5 19V13.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23 12V19"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "HeartPulse":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className={iconClass}
        >
          <path
            d="M14 23.2C14 23.2 4.5 17.2 4.5 10.6C4.5 7.5 6.9 5 9.9 5C11.7 5 13.2 5.9 14 7.3C14.8 5.9 16.3 5 18.1 5C21.1 5 23.5 7.5 23.5 10.6C23.5 17.2 14 23.2 14 23.2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 13.5H10.5L12.2 10.3L14.5 16.6L16.4 12.4L17.6 13.5H20.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Users":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className={iconClass}
        >
          <circle
            cx="14"
            cy="9.5"
            r="2.6"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="7.5"
            cy="11.2"
            r="2.1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="20.5"
            cy="11.2"
            r="2.1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9.6 21C9.6 17.8 11.5 15.6 14 15.6C16.5 15.6 18.4 17.8 18.4 21"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M4.2 20.8C4.2 18.3 5.6 16.6 7.5 16.6C8.6 16.6 9.5 17.1 10.2 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M23.8 20.8C23.8 18.3 22.4 16.6 20.5 16.6C19.4 16.6 18.5 17.1 17.8 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function RiseLine({
  children,
  visible,
  delay,
}: {
  children: ReactNode;
  visible: boolean;
  delay: number;
}) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden whitespace-nowrap pb-[0.14em]">
      <span
        className={`block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
          visible ? "translate-y-0" : "translate-y-[115%]"
        }`}
        style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      >
        {children}
      </span>
    </span>
  );
}

export default function SupportMission() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const reducedFrame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(reducedFrame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    let frame = 0;

    const updateParallax = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      const range = viewport / 2 + rect.height / 2;
      const progress = Math.max(
        -1,
        Math.min(1, (rect.top + rect.height / 2 - viewport / 2) / range)
      );
      node.style.setProperty(
        "--parallax-y",
        `${(progress * -10).toFixed(2)}px`
      );
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <section
      id="mission"
      ref={sectionRef}
      aria-labelledby="support-mission-heading"
      className={`${bodyFont.className} group/section relative w-full scroll-mt-20 overflow-hidden bg-white`}
    >
      <style>{MISSION_CSS}</style>

      <div className="relative mx-auto w-full md:flex md:min-h-[540px] lg:aspect-[1202/575] lg:min-h-[560px] 2xl:max-h-[720px]">
        <div className="relative h-[300px] w-full overflow-hidden sm:h-[380px] md:absolute md:inset-y-0 md:left-0 md:h-full md:w-[63%]">
          <div
            className={`absolute inset-0 transition-[clip-path] duration-[1400ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:inset(0)] ${
              isVisible
                ? "[clip-path:inset(0_0_0_0)]"
                : "[clip-path:inset(0_100%_0_0)]"
            }`}
          >
            <div
              className={`absolute inset-0 transition-transform duration-[1800ms] ${EASE} motion-reduce:scale-100 motion-reduce:transition-none ${
                isVisible ? "scale-100" : "scale-[1.12]"
              }`}
            >
              <div
                className="absolute inset-x-0 -inset-y-[4%] will-change-transform motion-reduce:inset-y-0 motion-reduce:will-change-auto"
                style={{
                  transform: "translate3d(0, var(--parallax-y, 0px), 0)",
                }}
              >
                <Image
                  src={missionData.image}
                  alt={missionData.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 63vw"
                  className="object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover/section:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/section:scale-100"
                />
              </div>
            </div>
          </div>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          className="pointer-events-none relative z-10 -mt-12 block h-[48px] w-full md:hidden"
        >
          <path
            d="M0 10 C320 0 640 34 980 42 C1180 46 1320 34 1440 20 L1440 600 L0 600 Z"
            fill="#F68A1E"
          />
          <path
            d="M0 24 C340 16 680 46 1020 50 C1220 52 1350 42 1440 32 L1440 600 L0 600 Z"
            fill="#14662E"
          />
          <path d="M0 44 L1440 44 L1440 600 L0 600 Z" fill="#FFFFFF" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 1202 575"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
        >
          <path
            d="M662 0 L1202 0 L1202 575 L0 575 L0 498 C120 520 220 546 330 548 C520 552 650 480 700 420 C718 398 716 384 706 368 C680 330 640 312 646 280 C652 250 700 200 690 120 C686 80 676 40 662 0 Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M703 0 L724 0 C734 96 726 206 698 246 C676 276 654 286 646 298 L646 280 C650 272 664 266 684 238 C712 200 716 90 703 0 Z"
            fill="#14662E"
          />
          <path
            d="M662 0 L703 0 C716 90 712 200 684 238 C664 266 650 272 646 280 C652 250 700 200 690 120 C686 80 676 40 662 0 Z"
            fill="#F68A1E"
          />
          <g className="mission-breathe-l">
            <path
              d="M0 575 L0 498 C120 520 220 546 330 548 C520 552 650 480 700 420 L708 432 C640 512 520 575 380 575 Z"
              fill="#14662E"
            />
          </g>
          <path
            d="M0 498 C120 520 200 540 270 548 C190 548 90 540 0 528 Z"
            fill="#F68A1E"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          <g className="mission-breathe-r">
            <path
              d="M610 575 C780 560 1000 548 1202 540 L1202 575 Z"
              fill="#E2F1E2"
            />
            <path
              d="M810 553 C930 543 1060 524 1202 514 L1202 540 C1080 545 940 556 810 553 Z"
              fill="#F68A1E"
            />
          </g>
        </svg>

        <div className="relative z-20 mx-auto flex w-full max-w-[1280px] justify-end px-6 pb-10 pt-8 sm:px-10 sm:pb-14 sm:pt-12 md:flex-1 md:items-center md:py-18 lg:px-8 lg:pb-[88px] lg:pt-6">
          <div className="w-full text-center md:w-[44%] lg:w-[39%]">
            <div className="flex items-center justify-center gap-3 xl:gap-[21px]">
              <span
                aria-hidden="true"
                className={`mt-3 h-[2px] w-7 origin-right rounded-full bg-[#1B7A35] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:mt-4 sm:w-9 xl:mt-5 xl:w-[46px] ${
                  isVisible ? "scale-x-100" : "scale-x-0"
                }`}
                style={{ transitionDelay: isVisible ? "160ms" : "0ms" }}
              />
              <span
                className={`flex ${REVEAL} duration-[900ms] ${EASE} motion-reduce:rotate-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
                  isVisible
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-12 scale-75 opacity-0"
                }`}
                style={{ transitionDelay: isVisible ? "60ms" : "0ms" }}
              >
                <HandsHeartEmblem />
              </span>
              <span
                aria-hidden="true"
                className={`mt-3 h-[2px] w-7 origin-left rounded-full bg-[#1B7A35] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:mt-4 sm:w-9 xl:mt-5 xl:w-[44px] ${
                  isVisible ? "scale-x-100" : "scale-x-0"
                }`}
                style={{ transitionDelay: isVisible ? "160ms" : "0ms" }}
              />
            </div>

            <p
              className={`${headingFont.className} mt-2.5 text-[17px] font-bold leading-tight tracking-[-0.01em] text-[#0F6B33] ${REVEAL} duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[20px] md:text-[17px] lg:text-[20px] xl:text-[24px] ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: isVisible ? "180ms" : "0ms" }}
            >
              {missionData.eyebrow}
            </p>

            <h2
              id="support-mission-heading"
              className={`${headingFont.className} mt-3 text-[clamp(1.375rem,7.4vw,2.25rem)] font-extrabold leading-[1.17] tracking-[-0.025em] text-[#0D4D2A] md:text-[clamp(1.5rem,3.25vw,2.625rem)] lg:mt-4 xl:mt-[19px]`}
            >
              <RiseLine visible={isVisible} delay={260}>
                {missionData.headingLine1}
              </RiseLine>
              <RiseLine visible={isVisible} delay={340}>
                {missionData.headingLine2}
              </RiseLine>
              <RiseLine visible={isVisible} delay={420}>
                {missionData.headingLine3Prefix}{" "}
                <span className="text-[#F68A1E]">
                  {missionData.headingHighlightLine1}
                </span>
              </RiseLine>
              <RiseLine visible={isVisible} delay={500}>
                <span className="text-[#F68A1E]">
                  {missionData.headingHighlightLine2}
                </span>
              </RiseLine>
            </h2>

            <p
              className={`mx-auto mt-3 max-w-[480px] text-balance text-[15px] font-normal leading-[1.55] text-[#3D4650] ${REVEAL} duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[16px] md:mt-2 md:text-[14px] md:leading-[1.4] lg:text-[15.5px] xl:text-[17.5px] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: isVisible ? "600ms" : "0ms" }}
            >
              {missionData.description}
            </p>

            <div className="mx-auto mt-7 grid max-w-[480px] grid-cols-3 items-start md:mt-6 lg:mt-7 xl:mt-8 xl:max-w-[460px]">
              {missionData.pillars.map((pillar, index) => (
                <div
                  key={pillar.label}
                  className={`relative ${REVEAL} duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                  style={{
                    transitionDelay: isVisible
                      ? `${700 + index * 90}ms`
                      : "0ms",
                  }}
                >
                  {index === 1 && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 h-[82px] w-px bg-[#D8DCDF]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-0 top-1.5 h-[82px] w-px bg-[#D8DCDF]"
                      />
                    </>
                  )}
                  <div
                    className={`group flex min-h-[44px] flex-col items-center px-2 text-center transition-transform duration-300 ${EASE} hover:-translate-y-1 active:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:translate-y-0`}
                  >
                    <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#DCF2D5] text-[#145B2C] transition-colors duration-300 group-hover:bg-[#CCE9C3] group-active:bg-[#CCE9C3] sm:h-14 sm:w-14 md:h-12 md:w-12 lg:h-14 lg:w-14 xl:h-[58px] xl:w-[58px]">
                      {isVisible && (
                        <span
                          aria-hidden="true"
                          className="mission-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                          style={{
                            animationDelay: `${1000 + index * 140}ms`,
                          }}
                        />
                      )}
                      <PillarOutlineIcon icon={pillar.icon} />
                    </div>
                    <span
                      className={`${headingFont.className} mt-2 text-balance text-[13px] font-bold leading-snug text-[#0D2E1B] sm:text-[14.5px] md:text-[12.5px] lg:text-[14px] xl:text-[16px]`}
                    >
                      {pillar.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

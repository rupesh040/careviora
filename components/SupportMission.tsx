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

const MISSION_CSS = `
@keyframes mission-sheen {
  0% { transform: translateX(-130%) skewX(-18deg); }
  100% { transform: translateX(330%) skewX(-18deg); }
}
@keyframes mission-breathe {
  from { transform: scaleY(1); }
  to { transform: scaleY(1.06); }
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
      viewBox="0 0 44 40"
      fill="none"
      className="h-10 w-11 shrink-0 sm:h-11 sm:w-12"
    >
      <path
        d="M22 19.5C22 19.5 14.5 14.7 14.5 9.6C14.5 7 16.5 5 19 5C20.4 5 21.4 5.6 22 6.6C22.6 5.6 23.6 5 25 5C27.5 5 29.5 7 29.5 9.6C29.5 14.7 22 19.5 22 19.5Z"
        stroke="#F47B1B"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 20.5V27.8C11 30.2 12.6 32.3 15 33.4L19.2 35.3V28.4L15.2 24.4C14.4 23.6 13.1 23.7 12.4 24.5"
        stroke="#0D6B2E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 20.5C11 19.5 11.8 18.7 12.8 18.7C13.8 18.7 14.6 19.5 14.6 20.5V23.8"
        stroke="#0D6B2E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33 20.5V27.8C33 30.2 31.4 32.3 29 33.4L24.8 35.3V28.4L28.8 24.4C29.6 23.6 30.9 23.7 31.6 24.5"
        stroke="#0D6B2E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33 20.5C33 19.5 32.2 18.7 31.2 18.7C30.2 18.7 29.4 19.5 29.4 20.5V23.8"
        stroke="#0D6B2E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PillarOutlineIcon({ icon }: { icon: SupportMissionIconName }) {
  const iconClass =
    "h-6 w-6 transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100";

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
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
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
    window.addEventListener("resize", onScroll);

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

      <div className="relative mx-auto w-full md:min-h-[540px] lg:min-h-[600px]">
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
                className="absolute inset-x-0 -inset-y-[4%] will-change-transform motion-reduce:inset-y-0"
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
            fill="#F47B1B"
          />
          <path
            d="M0 24 C340 16 680 46 1020 50 C1220 52 1350 42 1440 32 L1440 600 L0 600 Z"
            fill="#0D5E2A"
          />
          <path d="M0 44 L1440 44 L1440 600 L0 600 Z" fill="#FFFFFF" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
        >
          <path
            d="M780 0 L1440 0 L1440 600 L0 600 L0 538 C220 564 560 546 720 434 C878 322 868 156 780 0 Z"
            fill="#FFFFFF"
          />
          <path
            d="M776 0 C852 140 854 300 710 426 C552 544 220 564 0 532 L0 554 C225 582 566 560 726 436 C878 312 886 146 806 0 Z"
            fill="#F47B1B"
          />
          <path
            d="M804 0 C880 142 874 308 724 434 C562 558 224 580 0 550 L0 600 C245 600 578 574 736 446 C892 318 906 148 844 0 Z"
            fill="#0D5E2A"
          />
          <g className="mission-breathe-r">
            <path
              d="M0 576 C380 600 760 598 1440 508 L1440 600 L0 600 Z"
              fill="#F47B1B"
            />
            <path
              d="M0 584 C420 600 840 596 1440 538 L1440 600 L0 600 Z"
              fill="#EAF4EA"
            />
          </g>
          <g className="mission-breathe-l">
            <path
              d="M0 548 C220 576 520 568 680 490 C510 588 220 600 0 600 Z"
              fill="#0D5E2A"
            />
          </g>
        </svg>

        <div className="relative z-20 mx-auto flex max-w-[1280px] justify-end px-6 py-14 pb-18 sm:px-10 sm:py-16 md:min-h-[540px] md:items-center md:py-18 lg:min-h-[600px] lg:px-12">
          <div className="w-full text-center md:w-[44%]">
            <div className="flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className={`h-[2px] w-7 origin-right rounded-full bg-[#2E7D32]/65 transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-9 ${
                  isVisible ? "scale-x-100" : "scale-x-0"
                }`}
                style={{ transitionDelay: isVisible ? "160ms" : "0ms" }}
              />
              <span
                className={`flex transition-[transform,opacity] duration-[900ms] ${EASE} motion-reduce:rotate-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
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
                className={`h-[2px] w-7 origin-left rounded-full bg-[#2E7D32]/65 transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-9 ${
                  isVisible ? "scale-x-100" : "scale-x-0"
                }`}
                style={{ transitionDelay: isVisible ? "160ms" : "0ms" }}
              />
            </div>

            <p
              className={`${headingFont.className} mt-2 text-[18px] font-bold tracking-[-0.01em] text-[#0D6B2E] transition-[transform,opacity] duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[20px] md:text-[17px] lg:text-[20px]`}
              style={{
                transitionDelay: isVisible ? "180ms" : "0ms",
                transform: undefined,
                opacity: isVisible ? 1 : 0,
                translate: isVisible ? "0 0" : "0 16px",
              }}
            >
              {missionData.eyebrow}
            </p>

            <h2
              id="support-mission-heading"
              className={`${headingFont.className} mt-2.5 text-[30px] font-extrabold leading-[1.16] tracking-[-0.025em] text-[#0D4D2A] sm:text-[36px] md:text-[27px] lg:text-[36px] xl:text-[42px]`}
            >
              <RiseLine visible={isVisible} delay={260}>
                {missionData.headingLine1}
              </RiseLine>
              <RiseLine visible={isVisible} delay={340}>
                {missionData.headingLine2}
              </RiseLine>
              <RiseLine visible={isVisible} delay={420}>
                {missionData.headingLine3Prefix}{" "}
                <span className="text-[#F47B1B]">
                  {missionData.headingHighlightLine1}
                </span>
              </RiseLine>
              <RiseLine visible={isVisible} delay={500}>
                <span className="text-[#F47B1B]">
                  {missionData.headingHighlightLine2}
                </span>
              </RiseLine>
            </h2>

            <p
              className={`mx-auto mt-4 max-w-[480px] text-balance text-[15px] font-normal leading-[1.6] text-[#3F4A56] transition-[transform,opacity] duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[16px] md:text-[14px] lg:text-[15.5px] xl:text-[16.5px] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: isVisible ? "600ms" : "0ms" }}
            >
              {missionData.description}
            </p>

            <div className="mx-auto mt-7 grid max-w-[480px] grid-cols-3 items-start md:mt-6 lg:mt-8">
              {missionData.pillars.map((pillar, index) => (
                <div
                  key={pillar.label}
                  className={`transition-[transform,opacity] duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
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
                  <div
                    className={`group flex min-h-[44px] flex-col items-center px-2 text-center transition-transform duration-300 ${EASE} hover:-translate-y-1 active:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:translate-y-0 ${
                      index === 1 ? "border-x border-zinc-200/80" : ""
                    }`}
                  >
                    <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#DCF0DC] text-[#145B2C] transition-colors duration-300 group-hover:bg-[#CCE7CC] group-active:bg-[#CCE7CC] sm:h-14 sm:w-14 md:h-12 md:w-12 lg:h-14 lg:w-14">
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
                      className={`${headingFont.className} mt-2.5 text-balance text-[13px] font-bold leading-snug text-[#0D2E1B] sm:text-[14.5px] md:text-[12.5px] lg:text-[14px]`}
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
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import contentJson from "@/data/content.json";
import type { ContentData } from "@/data/type";

const content = contentJson as ContentData;
const aboutData = content.NexOilGas.sections.About.variants.NexOilGasAbout1;

const REVEAL_BASE =
  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none";

const REVEAL_SHOWN = "translate-y-0 scale-100 opacity-100";

function reveal(visible: boolean, hidden: string) {
  return `${REVEAL_BASE} ${visible ? REVEAL_SHOWN : hidden}`;
}

function LeafOutlineIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4 shrink-0 text-[#1F8A3C]"
    >
      <path d="M16.5 3.5C11.2 3.5 6.8 6 4.7 10.2C4.1 11.4 3.8 12.8 3.9 14.1L2.7 15.3C2.4 15.6 2.4 16.1 2.7 16.4C3 16.7 3.5 16.7 3.8 16.4L5 15.2C6.3 15.4 7.7 15.1 9 14.4C13.1 12.3 16.5 8.4 16.5 3.5ZM7.2 12.2C8.8 10.6 10.8 9.2 13 8.2C11.2 9.6 9.5 11.2 8.1 13C7.7 12.8 7.4 12.5 7.2 12.2Z" />
    </svg>
  );
}

function MissionCommunityIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="4.5 6.5 25 25"
      fill="none"
      className="h-8 w-8 transition-transform duration-300 ease-out group-hover:scale-110 sm:h-11 sm:w-11"
    >
      <circle cx="18" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12.2" cy="11.8" r="1.8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="23.8" cy="11.8" r="1.8" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M14.6 17.5C14.6 15.5 16.1 14 18 14C19.9 14 21.4 15.5 21.4 17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9.6 17.5C9.6 15.9 10.7 14.8 12.2 14.8C13.2 14.8 14 15.3 14.5 16.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M26.4 17.5C26.4 15.9 25.3 14.8 23.8 14.8C22.8 14.8 22 15.3 21.5 16.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6.5 22.5H9.5V28H6.5V22.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 23.2L13 21.5C14 21 15.1 20.9 16.1 21.2L20.5 22.6C21.3 22.9 21.7 23.7 21.5 24.4C21.2 25.2 20.4 25.6 19.6 25.3L15.6 24.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.2 24.6L25.8 22.7C26.7 22.3 27.7 22.7 28 23.6C28.3 24.4 27.9 25.4 27 25.8L19.6 28.8C18.5 29.2 17.3 29.3 16.2 29L9.5 27.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) {
      return;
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
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about-us"
      ref={sectionRef}
      aria-labelledby="about-ngo-heading"
      className="w-full scroll-mt-20 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-10 sm:px-8 sm:py-14 md:py-18 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 xl:grid-cols-[530px_minmax(0,1fr)]">
          <div className="mx-auto w-full max-w-[530px] lg:mx-0">
            <div className="relative aspect-[640/680] w-full [container-type:inline-size]">
              <svg
                aria-hidden="true"
                viewBox="0 0 490 490"
                className={`pointer-events-none absolute left-0 top-0 z-0 aspect-square w-[76.5625%] overflow-visible transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:rotate-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                  isVisible ? "rotate-0 opacity-100" : "-rotate-[16deg] opacity-0"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <path
                  d="M 413.4 44.3 A 262 262 0 0 1 501.3 299.5 A 340 340 0 0 0 413.4 44.3 Z"
                  fill="#1F8A3C"
                />
                <path
                  d="M 35.8 402.7 A 262 262 0 0 0 222.2 506 A 424 424 0 0 1 35.8 402.7 Z"
                  fill="#F47B1B"
                />
              </svg>

              <div
                className={`absolute left-0 top-0 z-10 aspect-square w-[76.5625%] ${reveal(
                  isVisible,
                  "scale-95 opacity-0"
                )}`}
              >
                <div className="group relative h-full w-full overflow-hidden rounded-full border-[5px] border-white bg-zinc-100 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.18)]">
                  <Image
                    src={aboutData.primaryImage}
                    alt={aboutData.primaryImageAlt}
                    fill
                    sizes="(max-width: 1023px) 70vw, 410px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div
                className={`absolute left-[38.5938%] top-[37.7941%] z-20 aspect-square w-[60.625%] ${reveal(
                  isVisible,
                  "translate-y-6 opacity-0"
                )}`}
                style={{ transitionDelay: "140ms" }}
              >
                <div className="group relative h-full w-full overflow-hidden rounded-full border-[6px] border-white bg-zinc-100 shadow-[0_18px_38px_-10px_rgba(15,23,42,0.22)]">
                  <Image
                    src={aboutData.secondaryImage}
                    alt={aboutData.secondaryImageAlt}
                    fill
                    sizes="(max-width: 1023px) 55vw, 330px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div
                className={`absolute left-[33.9063%] top-[73.5294%] z-30 w-[31.25%] ${reveal(
                  isVisible,
                  "translate-y-6 opacity-0"
                )}`}
                style={{ transitionDelay: "230ms" }}
              >
                <div className="rounded-[18px] border-[5px] border-white bg-[#F47B1B] px-[2cqw] py-[2.6cqw] text-center text-white shadow-[0_14px_30px_-8px_rgba(244,123,27,0.48)] transition-transform duration-300 ease-out hover:-translate-y-1">
                  <p className="text-[length:clamp(26px,9cqw,50px)] font-bold leading-none tracking-tight">
                    {aboutData.stat.value}
                  </p>
                  <p className="mt-[1.2cqw] text-[length:clamp(11px,3cqw,17px)] font-semibold leading-[1.4] text-white/95">
                    {aboutData.stat.line1}
                    <span className="block">{aboutData.stat.line2}</span>
                  </p>
                  <span
                    aria-hidden="true"
                    className="mx-auto mt-[1.8cqw] block h-[2px] w-[9.75cqw] rounded-full bg-white/80"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <div
              className={`inline-flex items-center gap-2.5 rounded-full border border-[#CBE4D0] bg-[#F2F9F3] px-5 py-1.5 text-[14px] font-semibold leading-5 tracking-[-0.01em] text-[#114B22] sm:text-[15px] ${reveal(
                isVisible,
                "translate-y-4 opacity-0"
              )}`}
            >
              <LeafOutlineIcon />
              <span>{aboutData.badgeText}</span>
            </div>

            <h2
              id="about-ngo-heading"
              className={`mt-5 text-[26px] font-bold leading-[1.18] tracking-[-0.02em] text-[#082F1B] sm:text-[38px] xl:text-[44px] ${reveal(
                isVisible,
                "translate-y-4 opacity-0"
              )}`}
              style={{ transitionDelay: "90ms" }}
            >
              <span className="block">{aboutData.headingLine1}</span>
              <span className="block">
                {aboutData.headingLine2Prefix}{" "}
                <span className="text-[#F47B1B]">
                  {aboutData.headingHighlight}
                </span>
              </span>
            </h2>

            <span
              aria-hidden="true"
              className={`mt-5 block h-1 w-20 origin-left rounded-full bg-[#F47B1B] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: "170ms" }}
            />

            <p
              className={`mt-5 max-w-[640px] text-[15px] leading-[1.6] text-[#3F4A56] sm:text-[16px] xl:text-[17px] ${reveal(
                isVisible,
                "translate-y-4 opacity-0"
              )}`}
              style={{ transitionDelay: "220ms" }}
            >
              {aboutData.description}
            </p>

            <div
              className={`mt-8 ${reveal(isVisible, "translate-y-5 opacity-0")}`}
              style={{ transitionDelay: "290ms" }}
            >
              <div className="group flex flex-col gap-4 rounded-[20px] border border-[#E1ECE0] bg-[#EEF5EC] p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(13,99,44,0.16)] sm:flex-row sm:items-center sm:gap-[18px] sm:p-3.5 sm:pl-[18px]">
                <div className="flex min-w-0 flex-1 items-start gap-4 sm:gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1F8A3C] text-white shadow-sm transition-transform duration-300 ease-out group-hover:scale-105 sm:h-[72px] sm:w-[72px]">
                    <MissionCommunityIcon />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[19px] font-bold leading-tight tracking-[-0.01em] text-[#082F1B] sm:text-[22px]">
                      {aboutData.mission.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.5] text-[#3F4A56] sm:text-[15px]">
                      {aboutData.mission.description}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-[100px] w-px shrink-0 bg-[#D5E2D6] sm:block"
                />

                <div className="relative aspect-[318/188] w-full shrink-0 overflow-hidden rounded-[16px] bg-zinc-100 shadow-sm sm:w-[43%] sm:max-w-[265px]">
                  <Image
                    src={aboutData.mission.image}
                    alt={aboutData.mission.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 265px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <span
              aria-hidden="true"
              className={`mt-7 block h-px w-full origin-left bg-zinc-200/75 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: "380ms" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

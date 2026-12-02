"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { CareIcon } from "@/components/CareIcons";
import contentJson from "@/data/content.json";
import type { ContentData, SocialPlatform } from "@/data/type";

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
const volunteersData =
  content.NexOilGas.sections.Volunteers.variants.NexOilGasVolunteers1;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const VOLUNTEERS_CSS = `
@keyframes vol-sheen {
  0% { transform: translateX(-130%) skewX(-18deg); }
  100% { transform: translateX(380%) skewX(-18deg); }
}
.vol-sheen {
  animation: vol-sheen 1.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .vol-sheen {
    display: none;
  }
}
`;

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "facebook":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M11.6 17.5V10.7H13.9L14.2 8.1H11.6V6.4C11.6 5.6 11.8 5.1 12.9 5.1H14.3V2.7C14 2.7 13.1 2.6 12.1 2.6C9.9 2.6 8.5 3.9 8.5 6.2V8.1H6.2V10.7H8.5V17.5H11.6Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="h-5 w-5"
        >
          <rect
            x="3.2"
            y="3.2"
            width="13.6"
            height="13.6"
            rx="3.8"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="10"
            cy="10"
            r="3"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="13.9" cy="6.1" r="0.9" fill="currentColor" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M5.6 7.8H3.2V16H5.6V7.8ZM4.4 3.6C3.6 3.6 3 4.2 3 5C3 5.8 3.6 6.4 4.4 6.4C5.2 6.4 5.8 5.8 5.8 5C5.8 4.2 5.2 3.6 4.4 3.6ZM16.8 11.3C16.8 8.8 15.4 7.6 13.4 7.6C12 7.6 11.2 8.3 10.8 9V7.8H8.4V16H10.8V11.6C10.8 10.5 11.4 9.7 12.5 9.7C13.5 9.7 14.3 10.4 14.3 11.6V16H16.8V11.3Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M17.2 6.4C17 5.6 16.4 5 15.6 4.8C14.2 4.4 10 4.4 10 4.4C10 4.4 5.8 4.4 4.4 4.8C3.6 5 3 5.6 2.8 6.4C2.4 7.8 2.4 10 2.4 10C2.4 10 2.4 12.2 2.8 13.6C3 14.4 3.6 15 4.4 15.2C5.8 15.6 10 15.6 10 15.6C10 15.6 14.2 15.6 15.6 15.2C16.4 15 17 14.4 17.2 13.6C17.6 12.2 17.6 10 17.6 10C17.6 10 17.6 7.8 17.2 6.4ZM8.4 12.4V7.6L12.6 10L8.4 12.4Z" />
        </svg>
      );
  }
}

function RiseWords({
  text,
  visible,
  delay,
  accent = false,
}: {
  text: string;
  visible: boolean;
  delay: number;
  accent?: boolean;
}) {
  const words = text.split(" ").filter(Boolean);

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && " "}
          <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-bottom">
            <span
              className={`inline-block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                visible ? "translate-y-0" : "translate-y-[120%]"
              } ${accent ? "text-[#F47B1B]" : ""}`}
              style={{
                transitionDelay: visible ? `${delay + index * 70}ms` : "0ms",
              }}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </>
  );
}

export default function VolunteersSection() {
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
      id="volunteers"
      ref={sectionRef}
      aria-labelledby="volunteers-heading"
      className={`${bodyFont.className} relative w-full scroll-mt-20 overflow-hidden bg-white`}
    >
      <style>{VOLUNTEERS_CSS}</style>

      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-10 sm:py-14 md:py-18 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div
            className={`${headingFont.className} relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#E3F1E5] px-5 py-2 text-[16px] font-bold tracking-[-0.01em] text-[#145B2C] transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:px-7 sm:py-2.5 sm:text-[19px] lg:text-[20px] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent ${
                isVisible ? "vol-sheen" : "opacity-0"
              }`}
              style={{ animationDelay: "700ms" }}
            />
            <CareIcon
              icon="Users"
              className="h-6 w-6 text-[#145B2C] sm:h-7 sm:w-7"
            />
            <span>{volunteersData.badgeText}</span>
          </div>

          <h2
            id="volunteers-heading"
            className={`${headingFont.className} mt-4 text-balance text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0B4220] sm:text-[42px] lg:text-[50px]`}
          >
            <RiseWords
              text={volunteersData.headingPrefix}
              visible={isVisible}
              delay={120}
            />{" "}
            <RiseWords
              text={volunteersData.headingHighlight}
              visible={isVisible}
              delay={
                120 + volunteersData.headingPrefix.split(" ").length * 70
              }
              accent
            />
          </h2>

          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2"
          >
            <span
              className={`h-[3px] w-[48px] origin-right rounded-full bg-[#14532D] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-[56px] ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: isVisible ? "480ms" : "0ms" }}
            />
            <span
              className={`h-[3px] w-[48px] origin-left rounded-full bg-[#F47B1B] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-[56px] ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: isVisible ? "540ms" : "0ms" }}
            />
          </div>

          <p
            className={`mt-5 max-w-[760px] text-balance text-[15px] font-normal leading-[1.6] text-[#4B5563] transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:transition-none sm:text-[17px] lg:text-[19px] ${
              isVisible
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-3 opacity-0 blur-[3px]"
            }`}
            style={{ transitionDelay: isVisible ? "560ms" : "0ms" }}
          >
            {volunteersData.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-11 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5 xl:gap-6">
          {volunteersData.items.map((member, index) => {
            const delay = 640 + index * 90;

            return (
              <div
                key={member.name}
                className={`mx-auto w-full max-w-[420px] transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:max-w-none ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
                style={{
                  transitionDelay: isVisible ? `${delay}ms` : "0ms",
                }}
              >
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-[20px] border border-zinc-100 bg-white shadow-[0_12px_30px_-12px_rgba(15,23,42,0.14)] transition-all duration-500 ${EASE} hover:-translate-y-1.5 hover:border-[#14532D]/15 hover:shadow-[0_24px_46px_-14px_rgba(15,23,42,0.2)] active:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:translate-y-0`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E3F1E5]">
                    <div
                      className={`absolute inset-0 transition-[clip-path] duration-[1300ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:inset(0)] ${
                        isVisible
                          ? "[clip-path:inset(0_0_0_0)]"
                          : "[clip-path:inset(0_0_100%_0)]"
                      }`}
                      style={{
                        transitionDelay: isVisible ? `${delay + 80}ms` : "0ms",
                      }}
                    >
                      <div
                        className={`absolute inset-0 transition-transform duration-[1800ms] ${EASE} motion-reduce:scale-100 motion-reduce:transition-none ${
                          isVisible ? "scale-100" : "scale-[1.15]"
                        }`}
                        style={{
                          transitionDelay: isVisible
                            ? `${delay + 80}ms`
                            : "0ms",
                        }}
                      >
                        <div
                          className="absolute inset-x-0 -inset-y-[5%] will-change-transform motion-reduce:inset-y-0"
                          style={{
                            transform:
                              "translate3d(0, var(--parallax-y, 0px), 0)",
                          }}
                        >
                          <Image
                            src={member.image}
                            alt={member.imageAlt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col items-center px-5 pb-6 pt-5 text-center lg:px-4 xl:px-5">
                    <h3
                      className={`${headingFont.className} text-balance text-[21px] font-extrabold leading-snug tracking-[-0.015em] text-[#0D4A22] sm:text-[22px] xl:text-[24px]`}
                    >
                      {member.name}
                    </h3>

                    <p className="mt-1.5 text-[15px] font-semibold text-[#374151] sm:text-[16px] xl:text-[17px]">
                      {member.role}
                    </p>

                    <span
                      aria-hidden="true"
                      className={`mt-4 block origin-center transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                        isVisible ? "scale-x-100" : "scale-x-0"
                      }`}
                      style={{
                        transitionDelay: isVisible
                          ? `${delay + 420}ms`
                          : "0ms",
                      }}
                    >
                      <span
                        className={`block h-[3px] w-12 origin-center rounded-full bg-[#F47B1B] transition-transform duration-300 ${EASE} group-hover:scale-x-[1.4] motion-reduce:transition-none motion-reduce:group-hover:scale-x-100`}
                      />
                    </span>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                      {member.social.map((item, socialIndex) => (
                        <span
                          key={item.name}
                          className={`inline-flex transition-all duration-700 ${EASE} motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
                            isVisible
                              ? "scale-100 opacity-100"
                              : "scale-50 opacity-0"
                          }`}
                          style={{
                            transitionDelay: isVisible
                              ? `${delay + 520 + socialIndex * 60}ms`
                              : "0ms",
                          }}
                        >
                          <Link
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on ${item.name}`}
                            className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#E3F1E5] text-[#145B2C] transition-all duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#145B2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145B2C] active:scale-95 active:bg-[#145B2C] active:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100`}
                          >
                            <SocialIcon platform={item.icon} />
                          </Link>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
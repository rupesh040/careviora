"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import Image from "next/image";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import contentJson from "@/data/content.json";
import type { ContentData } from "@/data/type";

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
const testimonialsData =
  content.NexOilGas.sections.Testimonials.variants.NexOilGasTestimonials1;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const TESTIMONIAL_CSS = `
@keyframes testi-sheen {
  0% { transform: translateX(-130%) skewX(-18deg); }
  100% { transform: translateX(380%) skewX(-18deg); }
}
@keyframes testi-ring {
  from { transform: rotate(-24deg); opacity: 0; }
  to { transform: rotate(0deg); opacity: 1; }
}
.testi-sheen {
  animation: testi-sheen 1.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.testi-ring {
  transform-origin: center;
  animation: testi-ring 1.2s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .testi-sheen {
    display: none;
  }
  .testi-ring {
    animation: none;
  }
}
`;

function HeartBadgeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5 shrink-0 text-[#145B2C] sm:h-[22px] sm:w-[22px]"
    >
      <path d="M10 17.2C10 17.2 2.8 12.6 2.8 7.5C2.8 5.1 4.6 3.2 7 3.2C8.4 3.2 9.4 3.9 10 4.9C10.6 3.9 11.6 3.2 13 3.2C15.4 3.2 17.2 5.1 17.2 7.5C17.2 12.6 10 17.2 10 17.2Z" />
    </svg>
  );
}

function QuoteMarkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 text-[#145B2C] sm:h-6 sm:w-6"
    >
      <path d="M9.6 7C7.6 7 6 8.6 6 10.6C6 12.3 7.2 13.7 8.8 14C8.7 15.3 7.9 16.4 6.6 17.1C6.2 17.3 6.1 17.8 6.4 18.2C6.6 18.5 7.1 18.6 7.5 18.4C9.8 17.2 11.2 14.9 11.2 12.2V10.6C11.2 8.6 10.6 7 9.6 7ZM17.6 7C15.6 7 14 8.6 14 10.6C14 12.3 15.2 13.7 16.8 14C16.7 15.3 15.9 16.4 14.6 17.1C14.2 17.3 14.1 17.8 14.4 18.2C14.6 18.5 15.1 18.6 15.5 18.4C17.8 17.2 19.2 14.9 19.2 12.2V10.6C19.2 8.6 18.6 7 17.6 7Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-[22px] w-[22px] sm:h-[26px] sm:w-[26px]"
    >
      <path d="M9.53 2.58C9.72 2.18 10.28 2.18 10.47 2.58L12.44 6.57C12.52 6.72 12.66 6.83 12.83 6.85L17.24 7.49C17.67 7.56 17.85 8.09 17.53 8.4L14.34 11.51C14.22 11.63 14.16 11.8 14.19 11.97L14.94 16.36C15.02 16.79 14.56 17.12 14.17 16.92L10.24 14.85C10.09 14.77 9.91 14.77 9.76 14.85L5.83 16.92C5.44 17.12 4.98 16.79 5.06 16.36L5.81 11.97C5.84 11.8 5.78 11.63 5.66 11.51L2.47 8.4C2.15 8.09 2.33 7.56 2.76 7.49L7.17 6.85C7.34 6.83 7.48 6.72 7.56 6.57L9.53 2.58Z" />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={`h-5 w-5 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${
        direction === "left"
          ? "group-hover:-translate-x-0.5 motion-reduce:group-hover:translate-x-0"
          : "group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
      }`}
    >
      <path
        d={
          direction === "left"
            ? "M12.2 4.8L7 10L12.2 15.2"
            : "M7.8 4.8L13 10L7.8 15.2"
        }
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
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

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const total = testimonialsData.items.length;

  const stepSlide = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const reducedFrame = requestAnimationFrame(() => {
        setReducedMotion(true);
        setIsVisible(true);
      });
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
        `${(progress * -8).toFixed(2)}px`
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

  useEffect(() => {
    if (isPaused || reducedMotion || !isVisible || total <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, isVisible, total]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      stepSlide(delta < 0 ? 1 : -1);
    }
  };

  const arrowClass = `group hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E3F1E5] text-[#145B2C] transition-all duration-300 ${EASE} hover:scale-105 hover:bg-[#145B2C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145B2C] active:scale-95 active:bg-[#145B2C] active:text-white motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:inline-flex lg:h-[52px] lg:w-[52px]`;

  const mobileArrowClass = `group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E3F1E5] text-[#145B2C] transition-all duration-300 ${EASE} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145B2C] active:scale-95 active:bg-[#145B2C] active:text-white motion-reduce:transition-none motion-reduce:active:scale-100 sm:hidden`;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className={`${bodyFont.className} relative w-full scroll-mt-20 overflow-hidden bg-[#FAFCFA]`}
    >
      <style>{TESTIMONIAL_CSS}</style>

      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-10 sm:py-14 md:py-18 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div
            className={`${headingFont.className} relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#E3F1E5] px-5 py-2 text-[16px] font-bold tracking-[-0.01em] text-[#145B2C] transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:px-7 sm:py-2.5 sm:text-[19px] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent ${
                isVisible ? "testi-sheen" : "opacity-0"
              }`}
              style={{ animationDelay: "700ms" }}
            />
            <HeartBadgeIcon />
            <span>{testimonialsData.badgeText}</span>
          </div>

          <h2
            id="testimonials-heading"
            className={`${headingFont.className} mt-4 text-balance text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0D4D23] sm:text-[44px] lg:text-[54px]`}
          >
            <RiseWords
              text={testimonialsData.headingPrefix}
              visible={isVisible}
              delay={120}
            />{" "}
            <RiseWords
              text={testimonialsData.headingHighlight}
              visible={isVisible}
              delay={120 + testimonialsData.headingPrefix.split(" ").length * 70}
              accent
            />
          </h2>

          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2"
          >
            <span
              className={`h-[3px] w-[60px] origin-right rounded-full bg-[#14532D] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-[72px] ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: isVisible ? "480ms" : "0ms" }}
            />
            <span
              className={`h-[3px] w-[60px] origin-left rounded-full bg-[#F47B1B] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-[72px] ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: isVisible ? "540ms" : "0ms" }}
            />
          </div>

          <p
            className={`mt-5 max-w-[780px] text-balance text-[15px] font-normal leading-[1.6] text-[#2F3A4A] transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:transition-none sm:text-[18px] lg:text-[20px] ${
              isVisible
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-3 opacity-0 blur-[3px]"
            }`}
            style={{ transitionDelay: isVisible ? "560ms" : "0ms" }}
          >
            {testimonialsData.subtitle}
          </p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={`mt-9 flex touch-pan-y items-center justify-center gap-3 transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:mt-11 sm:gap-4 lg:mt-14 lg:gap-6 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: isVisible ? "700ms" : "0ms" }}
        >
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => stepSlide(-1)}
            className={arrowClass}
          >
            <ChevronIcon direction="left" />
          </button>

          <article
            className={`group w-full min-w-0 max-w-[1040px] flex-1 rounded-[22px] border border-zinc-100 bg-white px-5 pb-7 pt-8 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.14)] transition-shadow duration-500 ${EASE} hover:shadow-[0_22px_52px_-16px_rgba(15,23,42,0.18)] sm:rounded-[26px] sm:px-10 sm:py-10 lg:px-14 lg:py-12`}
          >
            <div
              aria-live={isPaused ? "polite" : "off"}
              className="grid grid-cols-1"
            >
              {testimonialsData.items.map((item, index) => {
                const active = index === activeIndex;

                return (
                  <div
                    key={item.name}
                    aria-hidden={!active}
                    className={`col-start-1 row-start-1 flex flex-col items-center gap-6 transition-all duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none md:flex-row md:gap-10 lg:gap-14 ${
                      active
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-2 opacity-0"
                    }`}
                    style={{ transitionDelay: active ? "140ms" : "0ms" }}
                  >
                    <div className="relative shrink-0 pl-3 pt-2 md:pl-0 md:pt-0">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-1 top-0 h-[68px] w-[68px] rounded-full bg-[#E6F3E6] sm:-left-4 sm:-top-3 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-2 -right-1 h-12 w-12 rounded-full bg-[#E6F3E6] sm:-right-2 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
                      />
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 220 220"
                        className={`pointer-events-none absolute -inset-2 hidden h-[calc(100%+16px)] w-[calc(100%+16px)] sm:block ${
                          active && isVisible ? "testi-ring" : ""
                        }`}
                      >
                        <path
                          d="M 28 158 A 104 104 0 0 0 92 210"
                          fill="none"
                          stroke="#86C592"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>

                      <div className="relative h-[148px] w-[148px] overflow-hidden rounded-full border-[3px] border-[#145B2C] bg-[#E6F3E6] shadow-sm sm:h-[210px] sm:w-[210px] lg:h-[236px] lg:w-[236px]">
                        <div
                          className={`absolute inset-0 transition-[clip-path] duration-[1400ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:circle(75%_at_50%_50%)] ${
                            isVisible
                              ? "[clip-path:circle(75%_at_50%_50%)]"
                              : "[clip-path:circle(0%_at_50%_50%)]"
                          }`}
                          style={{
                            transitionDelay: isVisible ? "900ms" : "0ms",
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
                              src={item.image}
                              alt={item.imageAlt}
                              fill
                              sizes="(max-width: 640px) 148px, (max-width: 1024px) 210px, 236px"
                              className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex w-full min-w-0 flex-1 flex-col items-center text-center md:items-start md:text-left">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#E3F1E5] transition-transform duration-700 ${EASE} motion-reduce:scale-100 motion-reduce:transition-none sm:h-12 sm:w-12 ${
                          active ? "scale-100" : "scale-75"
                        }`}
                        style={{ transitionDelay: active ? "260ms" : "0ms" }}
                      >
                        <QuoteMarkIcon />
                      </div>

                      <blockquote
                        className={`${bodyFont.className} mt-3.5 text-pretty text-[15px] font-normal leading-[1.7] text-[#1F2937] sm:mt-4 sm:text-[16px] sm:leading-[1.65] lg:text-[18px] lg:leading-[1.6]`}
                      >
                        {item.quote}
                      </blockquote>

                      <div className="mt-5 flex w-full flex-col items-center gap-3.5 border-t border-zinc-100 pt-5 sm:mt-6 sm:w-auto sm:flex-row sm:gap-6 sm:border-t-0 sm:pt-0 md:justify-start lg:mt-7">
                        <div>
                          <p
                            className={`${headingFont.className} text-[18px] font-bold leading-snug tracking-[-0.01em] text-[#145B2C] sm:text-[19px] lg:text-[23px]`}
                          >
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[14px] font-medium text-[#7A828E] sm:text-[15px] lg:text-[17px]">
                            {item.role}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="hidden h-10 w-px bg-zinc-300 sm:block lg:h-12"
                        />

                        <div
                          aria-label={`${item.rating} out of 5 stars`}
                          className="flex items-center gap-1 text-[#F7A91C] sm:gap-1.5"
                        >
                          {Array.from({ length: item.rating }).map(
                            (_, starIndex) => (
                              <span
                                key={starIndex}
                                className={`inline-flex transition-all duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
                                  active
                                    ? "translate-y-0 scale-100 opacity-100"
                                    : "translate-y-1 scale-50 opacity-0"
                                }`}
                                style={{
                                  transitionDelay: active
                                    ? `${380 + starIndex * 70}ms`
                                    : "0ms",
                                }}
                              >
                                <StarIcon />
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => stepSlide(1)}
            className={arrowClass}
          >
            <ChevronIcon direction="right" />
          </button>
        </div>

        <div
          className={`mt-5 flex items-center justify-center gap-2 transition-opacity duration-[900ms] ${EASE} motion-reduce:opacity-100 motion-reduce:transition-none sm:mt-5 sm:gap-0 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: isVisible ? "900ms" : "0ms" }}
        >
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => stepSlide(-1)}
            className={mobileArrowClass}
          >
            <ChevronIcon direction="left" />
          </button>

          <div className="flex items-center justify-center">
            {testimonialsData.items.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                  className="group flex h-11 w-8 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#145B2C] sm:w-9"
                >
                  <span
                    className={`block h-3 rounded-full transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                      active
                        ? "w-6 bg-[#0D5E2A]"
                        : "w-3 bg-[#BCE0C0] group-hover:bg-[#86C592]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => stepSlide(1)}
            className={mobileArrowClass}
          >
            <ChevronIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
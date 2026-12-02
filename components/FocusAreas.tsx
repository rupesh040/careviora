"use client";

import { useEffect, useRef, useState } from "react";
import { CareIcon } from "@/components/CareIcons";
import contentJson from "@/data/content.json";
import type { ContentData, FocusAreaTone } from "@/data/type";

const content = contentJson as ContentData;
const focusData =
  content.NexOilGas.sections.FocusAreas.variants.NexOilGasFocusAreas1;

function LeafBadgeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0 text-[#1B6B2E]"
    >
      <path d="M16.5 3.5C11.2 3.5 6.8 6 4.7 10.2C4.1 11.4 3.8 12.8 3.9 14.1L2.7 15.3C2.4 15.6 2.4 16.1 2.7 16.4C3 16.7 3.5 16.7 3.8 16.4L5 15.2C6.3 15.4 7.7 15.1 9 14.4C13.1 12.3 16.5 8.4 16.5 3.5ZM7.2 12.2C8.8 10.6 10.8 9.2 13 8.2C11.2 9.6 9.5 11.2 8.1 13C7.7 12.8 7.4 12.5 7.2 12.2Z" />
    </svg>
  );
}

const toneStyles: Record<
  FocusAreaTone,
  {
    circle: string;
    icon: string;
    cardHoverBorder: string;
    accentLine: string;
  }
> = {
  green: {
    circle: "bg-[#E6F3E6] group-hover:bg-[#DCF0DC] ring-[#14532D]/10",
    icon: "text-[#14532D]",
    cardHoverBorder: "hover:border-[#14532D]/20",
    accentLine: "bg-[#14532D]",
  },
  orange: {
    circle: "bg-[#FCEEE2] group-hover:bg-[#FAE4D1] ring-[#F46A16]/10",
    icon: "text-[#F46A16]",
    cardHoverBorder: "hover:border-[#F46A16]/25",
    accentLine: "bg-[#F46A16]",
  },
};

export default function FocusAreas() {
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
      id="focus-areas"
      ref={sectionRef}
      aria-labelledby="focus-areas-heading"
      className="w-full scroll-mt-20 bg-[#F9FAFB]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-10 sm:px-10 sm:py-14 md:py-18 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EA] px-4 py-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#114B22] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <LeafBadgeIcon />
            <span>{focusData.badgeText}</span>
          </div>

          <h2
            id="focus-areas-heading"
            className={`mt-4 text-[30px] font-bold leading-tight tracking-[-0.02em] text-[#082F1B] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[34px] lg:text-[38px] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "90ms" }}
          >
            {focusData.headingPart1}{" "}
            <span className="text-[#F47B1B]">{focusData.headingHighlight}</span>
          </h2>

          <div
            aria-hidden="true"
            className="mt-2.5 flex items-center justify-center gap-2"
          >
            <span
              className={`h-[3px] w-7 origin-right rounded-full bg-[#14532D] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: "180ms" }}
            />
            <span
              className={`h-[3px] w-7 origin-left rounded-full bg-[#F47B1B] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: "220ms" }}
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {focusData.items.map((item, index) => {
            const styles = toneStyles[item.tone];
            return (
              <div
                key={item.title}
                className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
                style={{
                  transitionDelay: isVisible ? `${180 + index * 90}ms` : "0ms",
                }}
              >
                <article
                  className={`group relative flex h-full flex-col items-center overflow-hidden rounded-[14px] border border-zinc-100 bg-white px-6 py-8 text-center shadow-[0_6px_24px_-8px_rgba(15,23,42,0.07)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-12px_rgba(15,23,42,0.12)] ${styles.cardHoverBorder}`}
                >
                  <div
                    className={`mb-5 flex h-16 w-16 items-center justify-center rounded-full ring-0 transition-all duration-300 ease-out group-hover:scale-105 group-hover:ring-4 ${styles.circle} ${styles.icon}`}
                  >
                    <CareIcon
                      icon={item.icon}
                      pulseStroke="#FCEEE2"
                      className="h-7 w-7 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="text-[17px] font-bold leading-snug tracking-[-0.01em] text-[#082F1B]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4B5563]">
                    {item.description}
                  </p>

                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-1/2 h-[2.5px] w-12 -translate-x-1/2 origin-center scale-x-0 rounded-t-full transition-transform duration-300 ease-out group-hover:scale-x-100 ${styles.accentLine}`}
                  />
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Inter } from "next/font/google";
import { CareIcon } from "@/components/CareIcons";
import contentJson from "@/data/content.json";
import type { ContentData, FocusAreaTone } from "@/data/type";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const content = contentJson as ContentData;
const impactData =
  content.NexOilGas.sections.ImpactStats.variants.NexOilGasImpact1;

const iconToneClasses: Record<FocusAreaTone, string> = {
  green: "text-[#145B2C]",
  orange: "text-[#F46A16]",
};

const REVEAL =
  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

function reveal(visible: boolean) {
  return `${REVEAL} ${
    visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
  }`;
}

function AnimatedCounter({
  target,
  suffix,
  active,
  delay,
}: {
  target: number;
  suffix: string;
  active: boolean;
  delay: number;
}) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!active) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frameId = 0;
    let startTime = 0;
    const duration = 1400;

    const tick = (now: number) => {
      if (!startTime) {
        startTime = now;
      }
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    const timeoutId = window.setTimeout(() => {
      frameId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [active, target, delay]);

  return (
    <span className="tabular-nums">
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function ImpactStats() {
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
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      aria-labelledby="impact-stats-heading"
      className={`${inter.className} w-full scroll-mt-20 border-y border-[#E2ECE2] bg-[#EFF5EF]`}
    >
      <div className="mx-auto max-w-[1280px] px-6 py-10 sm:px-8 sm:py-14 md:py-18">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-0">
          <div className="shrink-0 text-center lg:pr-10 lg:text-left xl:pr-14">
            <h2
              id="impact-stats-heading"
              className="text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-[#082F1B] sm:text-[26px] lg:text-[28px] xl:text-[32px]"
            >
              <span className={`block ${reveal(isVisible)}`}>
                {impactData.headingLine1}
              </span>
              <span
                className={`block text-[#F47B1B] ${reveal(isVisible)}`}
                style={{ transitionDelay: "80ms" }}
              >
                {impactData.headingHighlight}
              </span>
            </h2>
          </div>

          <span
            aria-hidden="true"
            className={`hidden h-20 w-[1.5px] shrink-0 origin-center bg-[#2E7D32]/70 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-y-100 motion-reduce:transition-none lg:block ${
              isVisible ? "scale-y-100" : "scale-y-0"
            }`}
            style={{ transitionDelay: "120ms" }}
          />

          <div className="grid w-full flex-1 grid-cols-2 gap-x-2 gap-y-8 lg:ml-2 lg:grid-cols-4 lg:gap-0">
            {impactData.items.map((item, index) => {
              const delay = 140 + index * 90;

              return (
                <div
                  key={item.label}
                  className={`relative flex justify-center ${reveal(isVisible)}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 hidden h-[82px] w-px -translate-y-1/2 bg-[#D5E0D5] lg:block"
                    />
                  ) : null}

                  <div className="group flex flex-col items-center px-3 text-center transition-transform duration-300 ease-out hover:-translate-y-0.5 lg:px-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110 ${iconToneClasses[item.tone]}`}
                    >
                      <CareIcon
                        icon={item.icon}
                        pulseStroke="#EFF5EF"
                        className="h-10 w-10"
                      />
                    </div>

                    <p className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#082F1B] lg:text-[28px] xl:text-[30px]">
                      <AnimatedCounter
                        target={item.number}
                        suffix={item.suffix}
                        active={isVisible}
                        delay={delay}
                      />
                    </p>

                    <p className="mt-1.5 text-[14px] font-normal leading-[1.3] text-[#3F4A56] transition-colors duration-300 ease-out group-hover:text-[#082F1B] lg:text-[15px] xl:text-[16px]">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

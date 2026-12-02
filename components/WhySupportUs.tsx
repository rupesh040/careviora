"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import { CareIcon } from "@/components/CareIcons";
import contentJson from "@/data/content.json";
import type { ContentData } from "@/data/type";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const content = contentJson as ContentData;
const whyData =
  content.NexOilGas.sections.WhySupportUs.variants.NexOilGasWhySupport1;

const REVEAL_BASE =
  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:rotate-0 motion-reduce:opacity-100 motion-reduce:transition-none";

const REVEAL_SHOWN = "translate-y-0 scale-100 rotate-0 opacity-100";

function reveal(visible: boolean, hidden: string) {
  return `${REVEAL_BASE} ${visible ? REVEAL_SHOWN : hidden}`;
}

function CenterLeafIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className="h-11 w-11 shrink-0 drop-shadow-[0_4px_8px_rgba(47,143,63,0.25)] transition-transform duration-500 ease-out hover:rotate-6 motion-reduce:transition-none motion-reduce:hover:rotate-0"
    >
      <defs>
        <linearGradient
          id="why-support-leaf-body"
          x1="8"
          y1="42"
          x2="42"
          y2="6"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#1F7A35" />
          <stop offset="0.55" stopColor="#3FA14A" />
          <stop offset="1" stopColor="#9AD35F" />
        </linearGradient>
        <linearGradient
          id="why-support-leaf-light"
          x1="10"
          y1="38"
          x2="38"
          y2="8"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <path
        d="M8 40C5.5 23 16 9.5 41 7C43 30 30 44 8 40Z"
        fill="url(#why-support-leaf-body)"
      />
      <path
        d="M8 40C5.5 23 16 9.5 41 7C30 14 17 26 8 40Z"
        fill="url(#why-support-leaf-light)"
      />
      <path
        d="M8 40C16 28 26 19 36.5 11.5"
        stroke="#F3FAF1"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17 31L15.5 23.5M23.5 24.5L22.5 17M20 28L28 28.5M27 21.5L34.5 22.5"
        stroke="#F3FAF1"
        strokeOpacity="0.75"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M8 40L3.5 44.5"
        stroke="#1F7A35"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function WhySupportUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const node = sectionRef.current;
    const layer = parallaxRef.current;
    if (!node || !layer) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const rect = node.getBoundingClientRect();
      const half = window.innerHeight / 2;
      const progress =
        (rect.top + rect.height / 2 - half) / (half + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      layer.style.transform = `translate3d(0, ${(-clamped * 12).toFixed(2)}px, 0) scale(1.1)`;
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section
      id="why-support"
      ref={sectionRef}
      aria-labelledby="why-support-heading"
      className={`${poppins.className} w-full scroll-mt-20 bg-[#F7FAF7]`}
    >
      <div className="mx-auto max-w-[1280px] px-6 py-10 sm:px-8 sm:py-14 md:py-18">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className={`h-[2px] w-12 origin-right rounded-full bg-[#F47B1B] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-14 ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />
            <span
              className={`flex ${reveal(isVisible, "scale-75 -rotate-[14deg] opacity-0")}`}
              style={{ transitionDelay: "120ms" }}
            >
              <CenterLeafIcon />
            </span>
            <span
              aria-hidden="true"
              className={`h-[2px] w-12 origin-left rounded-full bg-[#F47B1B] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-14 ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          <h2
            id="why-support-heading"
            className={`mt-0.5 text-[30px] font-bold leading-[1.2] tracking-[-0.01em] text-[#0D4D23] sm:text-[38px] lg:text-[44px] ${reveal(
              isVisible,
              "translate-y-4 opacity-0"
            )}`}
            style={{ transitionDelay: "80ms" }}
          >
            {whyData.headingPrefix}{" "}
            <span className="text-[#F47B1B]">{whyData.headingHighlight}</span>
          </h2>

          <p
            className={`mt-2 max-w-[620px] text-[15px] leading-[1.45] text-[#4B5563] sm:text-[17px] lg:text-[19px] ${reveal(
              isVisible,
              "translate-y-4 opacity-0"
            )}`}
            style={{ transitionDelay: "150ms" }}
          >
            {whyData.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] lg:gap-4">
          <div
            className={reveal(isVisible, "translate-y-6 opacity-0")}
            style={{ transitionDelay: "180ms" }}
          >
            <div className="group relative mx-auto max-w-[460px] pl-3 pt-3 lg:mx-0 lg:max-w-none lg:pl-[18px] lg:pt-3.5">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 h-[56.5%] w-[40%] rounded-[32px] bg-[#F47B1B] transition-transform duration-500 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              />
              <div className="relative overflow-hidden rounded-[26px] border-[8px] border-white bg-white shadow-[0_18px_42px_-14px_rgba(15,23,42,0.18)]">
                <div className="relative aspect-[4/2.8] w-full overflow-hidden rounded-[18px] bg-zinc-100">
                  <div
                    ref={parallaxRef}
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={whyData.image}
                      alt={whyData.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 35vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-6 lg:gap-y-5">
            {whyData.items.map((item, index) => (
              <div
                key={item.title}
                className={reveal(isVisible, "translate-y-6 opacity-0")}
                style={{ transitionDelay: `${200 + index * 90}ms` }}
              >
                <article className="group relative flex h-full items-center gap-4 overflow-hidden rounded-[20px] border border-zinc-200/60 bg-white py-4 pl-5 pr-3 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.1)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#14532D]/20 hover:shadow-[0_18px_36px_-12px_rgba(15,23,42,0.14)] motion-reduce:hover:translate-y-0 xl:gap-[18px] xl:py-5 xl:pr-2.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-[13px] left-[9px] w-2 rounded-l-[10px] border-l-[2.5px] border-[#F47B1B] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative ml-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-gradient-to-br from-[#EEF8EF] to-[#D5ECD8] text-[#1B7A36] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_14px_-6px_rgba(27,122,54,0.35)] ring-1 ring-[#1B7A36]/10 transition-all duration-300 ease-out group-hover:scale-105 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_20px_-6px_rgba(27,122,54,0.45)] group-hover:ring-[#1B7A36]/25 motion-reduce:group-hover:scale-100 xl:h-[72px] xl:w-[72px] xl:rounded-[18px]">
                    <CareIcon
                      icon={item.icon}
                      className="h-8 w-8 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0 xl:h-11 xl:w-11"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#0D4D23] sm:text-[17px] xl:text-[18px]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.6] tracking-[-0.01em] text-[#4B5563]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
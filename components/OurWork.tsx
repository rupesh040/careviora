"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { CareIcon, CenterLeafIcon } from "@/components/CareIcons";
import contentJson from "@/data/content.json";
import type { ContentData, FocusAreaTone } from "@/data/type";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const content = contentJson as ContentData;
const workData = content.NexOilGas.sections.OurWork.variants.NexOilGasOurWork1;

const badgeToneStyles: Record<FocusAreaTone, string> = {
  green: "bg-[#E7F4E8] text-[#145B2C]",
  orange: "bg-[#FCEEE2] text-[#F46A16]",
};

const easing = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function OurWork() {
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
      node.style.setProperty("--parallax-y", `${(progress * -10).toFixed(2)}px`);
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
      id="our-work"
      ref={sectionRef}
      aria-labelledby="our-work-heading"
      className={`${bodyFont.className} w-full scroll-mt-20 bg-white`}
    >
      <div className="mx-auto max-w-[1280px] px-6 py-10 sm:px-10 sm:py-14 md:py-18 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div
            className={`flex items-center justify-center gap-3 transition-all duration-700 ${easing} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-[2px] w-[72px] origin-right rounded-full bg-[#F47B1B] transition-transform duration-700 ${easing} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />
            <CenterLeafIcon />
            <span
              aria-hidden="true"
              className={`h-[2px] w-[72px] origin-left rounded-full bg-[#F47B1B] transition-transform duration-700 ${easing} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          <h2
            id="our-work-heading"
            className={`${headingFont.className} mt-1 text-[38px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0D4D23] transition-all duration-700 ${easing} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[46px] lg:text-[52px] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "80ms" }}
          >
            {workData.headingPrefix}{" "}
            <span className="text-[#F47B1B]">{workData.headingHighlight}</span>
          </h2>

          <p
            className={`mt-3 max-w-[640px] text-balance text-[16px] font-normal leading-[1.6] tracking-[0.005em] text-[#4B5563] transition-all duration-700 ${easing} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-[17px] lg:text-[18px] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            {workData.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workData.items.map((item, index) => (
            <div
              key={item.title}
              className={`transition-all duration-700 ${easing} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible ? `${170 + index * 85}ms` : "0ms",
              }}
            >
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-zinc-200/70 bg-white shadow-[0_10px_28px_-10px_rgba(15,23,42,0.12)] transition-all duration-300 ${easing} hover:-translate-y-1.5 hover:border-[#14532D]/20 hover:shadow-[0_22px_44px_-14px_rgba(15,23,42,0.18)] motion-reduce:hover:translate-y-0`}
              >
                <div className="relative aspect-[16/9.4] w-full overflow-hidden bg-zinc-100">
                  <div
                    className="absolute inset-x-0 -inset-y-[7%] will-change-transform motion-reduce:inset-y-0"
                    style={{
                      transform: "translate3d(0, var(--parallax-y, 0px), 0)",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                </div>

                <div className="relative z-10 mx-auto -mt-9 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white shadow-[0_6px_18px_-6px_rgba(15,23,42,0.2)] transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${badgeToneStyles[item.tone]}`}
                  >
                    <CareIcon
                      icon={item.icon}
                      pulseStroke="#FFFFFF"
                      className="h-7 w-7 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col items-center px-6 pb-6 pt-3 text-center">
                  <h3
                    className={`${headingFont.className} text-[19px] font-bold leading-snug tracking-[-0.01em] text-[#0D4D23] sm:text-[20px]`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 text-balance text-[14px] leading-[1.6] text-[#4B5563] sm:text-[14.5px]">
                    {item.description}
                  </p>

                  <span aria-hidden="true" className="mt-auto block pt-5">
                    <span className="block h-[3px] w-16 rounded-full bg-[#F47B1B] transition-all duration-300 ease-out group-hover:w-20 motion-reduce:transition-none" />
                  </span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
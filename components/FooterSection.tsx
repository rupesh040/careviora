"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans } from "next/font/google";
import { CareIcon, ContactGlyph, SocialIcon } from "@/components/CareIcons";
import contentJson from "@/data/content.json";
import type { ContentData } from "@/data/type";

const bodyFont = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const content = contentJson as ContentData;
const footerData = content.NexOilGas.sections.Footer.variants.NexOilGasFooter1;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const FOOTER_CSS = `
@keyframes footer-glow {
  from { transform: translate3d(-3%, 0, 0) scale(1); }
  to { transform: translate3d(3%, -4%, 0) scale(1.08); }
}
.footer-glow {
  animation: footer-glow 16s ease-in-out infinite alternate;
}
@media (prefers-reduced-motion: reduce) {
  .footer-glow {
    animation: none;
  }
}
`;

const tileClass =
  "flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[11px] border border-white/15 bg-gradient-to-br from-[#17843B] to-[#0B5A27] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]";

function revealClass(visible: boolean) {
  return `transition-[transform,opacity] duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;
}

function ColumnDivider({
  visible,
  delay,
}: {
  visible: boolean;
  delay: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-y-1 left-0 hidden w-px origin-top bg-white/25 transition-transform duration-[1300ms] ${EASE} motion-reduce:scale-y-100 motion-reduce:transition-none lg:block ${
        visible ? "scale-y-100" : "scale-y-0"
      }`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    />
  );
}

function ColumnHeading({
  id,
  title,
  visible,
  delay,
}: {
  id: string;
  title: string;
  visible: boolean;
  delay: number;
}) {
  return (
    <>
      <h2
        id={id}
        className="text-[21px] font-bold leading-tight tracking-[-0.01em] text-white sm:text-[22px] lg:text-[24px]"
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mt-2.5 block h-[4px] w-14 origin-left rounded-full bg-[#FFC20E] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
          visible ? "scale-x-100" : "scale-x-0"
        }`}
        style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      />
    </>
  );
}

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = footerRef.current;
    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
      { threshold: 0.1 }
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
      node.style.setProperty("--logo-y", `${(progress * -6).toFixed(2)}px`);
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

  const lastProgram = footerData.programs.length - 1;

  return (
    <footer
      ref={footerRef}
      aria-labelledby="footer-heading"
      className={`${bodyFont.className} relative w-full overflow-hidden bg-[#013A1E] text-white`}
    >
      <style>{FOOTER_CSS}</style>

      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>

      <div
        aria-hidden="true"
        className="footer-glow pointer-events-none absolute -left-24 -top-24 h-[360px] w-[520px] rounded-full bg-[#0F6B30]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 py-12 pb-8 sm:px-10 md:py-18 md:pb-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,27fr)_minmax(0,19fr)_minmax(0,28fr)_minmax(0,26fr)] lg:gap-0">
          <div className={`relative lg:pr-8 ${revealClass(isVisible)}`}>
            <Link
              href="/"
              className="inline-block rounded-md transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC20E] motion-reduce:transition-none"
            >
              <div
                className="will-change-transform motion-reduce:transform-none"
                style={{ transform: "translate3d(0, var(--logo-y, 0px), 0)" }}
              >
                <Image
                  src={footerData.logo}
                  alt={footerData.logoAlt}
                  width={1086}
                  height={362}
                  className="h-[72px] w-auto object-contain sm:h-20 lg:h-[88px]"
                />
              </div>
            </Link>

            <p className="mt-5 max-w-[310px] text-[15px] leading-[1.7] text-white/95 sm:text-[16px]">
              {footerData.description}
            </p>

            <div className="mt-6 flex items-center gap-3.5">
              {footerData.social.map((item, index) => (
                <span
                  key={item.name}
                  className={`inline-flex transition-[transform,opacity] duration-700 ${EASE} motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${320 + index * 70}ms` : "0ms",
                  }}
                >
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#0F7A33] text-white shadow-[0_6px_14px_-6px_rgba(0,0,0,0.5)] transition-[transform,background-color] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#F47B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC20E] active:scale-95 active:bg-[#F47B1B] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100`}
                  >
                    <SocialIcon platform={item.icon} />
                  </Link>
                </span>
              ))}
            </div>
          </div>

          <div
            className={`relative lg:pl-8 lg:pr-6 ${revealClass(isVisible)}`}
            style={{ transitionDelay: isVisible ? "90ms" : "0ms" }}
          >
            <ColumnDivider visible={isVisible} delay={200} />
            <ColumnHeading
              id="footer-quick-links"
              title={footerData.quickLinksTitle}
              visible={isVisible}
              delay={260}
            />

            <nav aria-labelledby="footer-quick-links" className="mt-4">
              <ul>
                {footerData.quickLinks.map((link, index) => (
                  <li
                    key={link.name}
                    className={`transition-[transform,opacity] duration-700 ${EASE} motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-2 opacity-0"
                    }`}
                    style={{
                      transitionDelay: isVisible
                        ? `${300 + index * 60}ms`
                        : "0ms",
                    }}
                  >
                    <Link
                      href={link.href}
                      className="group inline-flex min-h-[44px] items-center gap-3 rounded-md text-[16px] font-normal text-white transition-colors duration-300 hover:text-[#FFC20E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC20E] active:text-[#FFC20E] motion-reduce:transition-none lg:text-[17px]"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={`h-4 w-4 shrink-0 text-white transition-[transform,color] duration-300 ${EASE} group-hover:translate-x-1 group-hover:text-[#FFC20E] group-active:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-active:translate-x-0`}
                      >
                        <path
                          d="M5.8 3.2L10.6 8L5.8 12.8"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div
            className={`relative lg:pl-10 lg:pr-8 ${revealClass(isVisible)}`}
            style={{ transitionDelay: isVisible ? "180ms" : "0ms" }}
          >
            <ColumnDivider visible={isVisible} delay={320} />
            <ColumnHeading
              id="footer-programs"
              title={footerData.programsTitle}
              visible={isVisible}
              delay={380}
            />

            <nav aria-labelledby="footer-programs" className="mt-5">
              <ul className="space-y-1.5">
                {footerData.programs.map((program, index) => (
                  <li
                    key={program.name}
                    className={`transition-[transform,opacity] duration-700 ${EASE} motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-2 opacity-0"
                    }`}
                    style={{
                      transitionDelay: isVisible
                        ? `${420 + index * 70}ms`
                        : "0ms",
                    }}
                  >
                    <Link
                      href={program.href}
                      className="group flex items-center gap-4 rounded-[11px] text-[16px] font-normal text-white transition-colors duration-300 hover:text-[#FFC20E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC20E] active:text-[#FFC20E] motion-reduce:transition-none lg:text-[17px]"
                    >
                      <span
                        className={`${tileClass} transition-transform duration-300 ${EASE} group-hover:-translate-y-0.5 group-hover:scale-105 group-active:scale-105 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100`}
                      >
                        <CareIcon
                          icon={program.icon}
                          pulseStroke="#126B2E"
                          className="h-6 w-6"
                        />
                      </span>
                      <span className="relative flex min-h-[50px] flex-1 items-center">
                        <span>{program.name}</span>
                        {index < lastProgram && (
                          <span
                            aria-hidden="true"
                            className={`absolute inset-x-0 -bottom-[3px] h-px origin-left bg-white/30 transition-transform duration-[1100ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                              isVisible ? "scale-x-100" : "scale-x-0"
                            }`}
                            style={{
                              transitionDelay: isVisible
                                ? `${520 + index * 80}ms`
                                : "0ms",
                            }}
                          />
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div
            className={`relative lg:pl-9 ${revealClass(isVisible)}`}
            style={{ transitionDelay: isVisible ? "270ms" : "0ms" }}
          >
            <ColumnDivider visible={isVisible} delay={440} />
            <ColumnHeading
              id="footer-contact"
              title={footerData.contactTitle}
              visible={isVisible}
              delay={500}
            />

            <div className="mt-6 space-y-5">
              {footerData.contactItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`group flex items-start gap-3.5 transition-[transform,opacity] duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                  style={{
                    transitionDelay: isVisible
                      ? `${540 + index * 90}ms`
                      : "0ms",
                  }}
                >
                  <span
                    className={`${tileClass} transition-transform duration-300 ${EASE} group-hover:-translate-y-0.5 group-hover:scale-105 group-active:scale-105 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100`}
                  >
                    <ContactGlyph
                      type={item.type}
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] font-bold leading-snug text-white lg:text-[17px]">
                      {item.label}
                    </p>
                    <div className="mt-0.5 text-[14px] leading-[1.5] text-white/95 sm:text-[14.5px]">
                      {item.lines.map((line) =>
                        line.href ? (
                          <a
                            key={line.text}
                            href={line.href}
                            className="block break-words py-0.5 transition-colors duration-300 hover:text-[#FFC20E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC20E] motion-reduce:transition-none"
                          >
                            {line.text}
                          </a>
                        ) : (
                          <p key={line.text} className="py-0.5">
                            {line.text}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-12 pt-7 text-center text-[14px] text-white sm:text-[16px] lg:mt-14 lg:text-[18px]">
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-px origin-center bg-white/45 transition-transform duration-[1400ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
              isVisible ? "scale-x-100" : "scale-x-0"
            }`}
            style={{ transitionDelay: isVisible ? "560ms" : "0ms" }}
          />
          <p
            className={`text-balance transition-[transform,opacity] duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: isVisible ? "700ms" : "0ms" }}
          >
            {footerData.copyrightPrefix}{" "}
            <span className="font-semibold text-[#FFC20E]">
              {footerData.copyrightBrand}
            </span>{" "}
            {footerData.copyrightSuffix}
          </p>
        </div>
      </div>
    </footer>
  );
}
"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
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
const galleryData =
  content.NexOilGas.sections.Gallery.variants.NexOilGasGallery1;

const TOTAL = galleryData.items.length;
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const GALLERY_CSS = `
@keyframes gallery-sheen {
  0% { transform: translateX(-120%) skewX(-18deg); }
  100% { transform: translateX(380%) skewX(-18deg); }
}
@keyframes gallery-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes gallery-pop {
  0% { transform: scale(0); }
  70% { transform: scale(1.25); }
  100% { transform: scale(1); }
}
@keyframes gallery-glint {
  from { background-position: 0% 0; }
  to { background-position: 100% 0; }
}
@keyframes gallery-drift-a {
  from { transform: translateX(0); }
  to { transform: translateX(-18px); }
}
@keyframes gallery-drift-b {
  from { transform: translateX(0); }
  to { transform: translateX(18px); }
}
@keyframes gallery-breathe {
  from { opacity: 0.45; transform: scale(1); }
  to { opacity: 0.8; transform: scale(1.1); }
}
@keyframes gallery-slide-next {
  from { opacity: 0; transform: translateX(28px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes gallery-slide-prev {
  from { opacity: 0; transform: translateX(-28px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes gallery-tick {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
.gallery-sheen {
  animation: gallery-sheen 1.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.gallery-draw {
  stroke-dasharray: 1;
  animation: gallery-draw 1s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.gallery-pop {
  transform-box: fill-box;
  transform-origin: center;
  animation: gallery-pop 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.gallery-glint {
  background-image: linear-gradient(100deg, #f47b1b 40%, #ffc38a 50%, #f47b1b 60%);
  background-size: 250% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gallery-glint 1.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.gallery-drift-a {
  animation: gallery-drift-a 12s ease-in-out infinite alternate;
}
.gallery-drift-b {
  animation: gallery-drift-b 14s ease-in-out infinite alternate;
}
.gallery-breathe {
  animation: gallery-breathe 8s ease-in-out infinite alternate;
}
.gallery-slide-next {
  animation: gallery-slide-next 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.gallery-slide-prev {
  animation: gallery-slide-prev 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.gallery-tick {
  animation: gallery-tick 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .gallery-sheen,
  .gallery-draw,
  .gallery-pop,
  .gallery-glint,
  .gallery-drift-a,
  .gallery-drift-b,
  .gallery-breathe,
  .gallery-slide-next,
  .gallery-slide-prev,
  .gallery-tick {
    animation: none !important;
  }
  .gallery-sheen {
    display: none;
  }
}
`;

function GalleryBadgeIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-7 w-7 shrink-0 text-[#145B2C]"
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.9"
        pathLength={1}
        className={visible ? "gallery-draw" : undefined}
        style={{ animationDelay: "300ms" }}
      />
      <circle
        cx="8.6"
        cy="9.6"
        r="1.5"
        fill="currentColor"
        className={visible ? "gallery-pop" : undefined}
        style={{ animationDelay: "850ms" }}
      />
      <path
        d="M5.4 17L10 12.4L13.2 15.4L15.8 12.9L18.8 17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className={visible ? "gallery-draw" : undefined}
        style={{ animationDelay: "600ms" }}
      />
    </svg>
  );
}

function RevealWords({
  text,
  visible,
  delay,
  highlight = false,
}: {
  text: string;
  visible: boolean;
  delay: number;
  highlight?: boolean;
}) {
  const words = text.split(" ").filter(Boolean);

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && " "}
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className={`inline-block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                visible ? "translate-y-0" : "translate-y-[110%]"
              } ${
                highlight
                  ? visible
                    ? "gallery-glint"
                    : "text-[#F47B1B]"
                  : ""
              }`}
              style={{
                transitionDelay: visible ? `${delay + index * 70}ms` : "0ms",
                animationDelay: `${delay + index * 70 + 700}ms`,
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

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [dialogShown, setDialogShown] = useState(false);
  const [slide, setSlide] = useState<"next" | "prev" | null>(null);

  const isOpen = activeIndex !== null;

  const closeDialog = useCallback(() => {
    if (closeTimer.current !== null) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setActiveIndex(null);
      return;
    }

    setDialogShown(false);
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setActiveIndex(null);
    }, 300);
  }, []);

  const navigate = useCallback((step: 1 | -1) => {
    setSlide(step === 1 ? "next" : "prev");
    setActiveIndex((prev) =>
      prev === null ? null : (prev + step + TOTAL) % TOTAL
    );
  }, []);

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
      { threshold: 0.12 }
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
      node.style.setProperty("--parallax-y", `${(progress * -12).toFixed(2)}px`);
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
    if (!isOpen) {
      const resetFrame = requestAnimationFrame(() => setDialogShown(false));
      return () => cancelAnimationFrame(resetFrame);
    }

    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => setDialogShown(true));
    });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDialog();
      } else if (event.key === "ArrowRight") {
        navigate(1);
      } else if (event.key === "ArrowLeft") {
        navigate(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeDialog, navigate]);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const activeItem =
    activeIndex !== null ? galleryData.items[activeIndex] : null;

  const prefixWordCount = galleryData.headingPrefix
    .split(" ")
    .filter(Boolean).length;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className={`${bodyFont.className} relative w-full scroll-mt-20 overflow-hidden bg-white`}
    >
      <style>{GALLERY_CSS}</style>

      <div
        aria-hidden="true"
        className="gallery-breathe pointer-events-none absolute left-0 right-0 top-16 mx-auto h-56 w-[min(640px,90%)] rounded-full bg-[#DDEFE0] opacity-60 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 py-10 pb-16 sm:px-10 sm:py-14 sm:pb-24 md:py-18 lg:px-12 lg:pb-32">
        <div className="flex flex-col items-center text-center">
          <div
            className={`${headingFont.className} relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#E3F1E5] px-5 py-2.5 text-[16px] font-bold tracking-[-0.01em] text-[#145B2C] transition-all duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:px-6 sm:py-3 sm:text-[18px] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent ${
                isVisible ? "gallery-sheen" : "opacity-0"
              }`}
              style={{ animationDelay: "700ms" }}
            />
            <GalleryBadgeIcon visible={isVisible} />
            <span>{galleryData.badgeText}</span>
          </div>

          <h2
            id="gallery-heading"
            className={`${headingFont.className} mt-5 text-balance text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0D4D23] sm:text-[40px] lg:text-[48px]`}
          >
            <RevealWords
              text={galleryData.headingPrefix}
              visible={isVisible}
              delay={120}
            />{" "}
            <RevealWords
              text={galleryData.headingHighlight}
              visible={isVisible}
              delay={120 + prefixWordCount * 70}
              highlight
            />
          </h2>

          <div
            aria-hidden="true"
            className="mt-4 flex items-center justify-center gap-2"
          >
            <span
              className={`h-[3px] w-[60px] origin-right rounded-full bg-[#14532D] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-[72px] ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: "420ms" }}
            />
            <span
              className={`h-[3px] w-[60px] origin-left rounded-full bg-[#F47B1B] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-[72px] ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
              style={{ transitionDelay: "480ms" }}
            />
          </div>

          <p
            className={`mt-4 max-w-[760px] text-balance text-[16px] font-normal leading-[1.55] tracking-[0.003em] text-[#3F4A56] transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:transition-none sm:text-[18px] lg:text-[20px] ${
              isVisible
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-3 opacity-0 blur-[3px]"
            }`}
            style={{ transitionDelay: isVisible ? "520ms" : "0ms" }}
          >
            {galleryData.subtitle}
          </p>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {galleryData.items.map((item, index) => {
            const delay = 560 + (index % 4) * 80 + Math.floor(index / 4) * 160;
            const dimmed = hoveredIndex !== null && hoveredIndex !== index;

            return (
              <div
                key={item.image}
                className={`transition-all duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
                style={{
                  transitionDelay: isVisible ? `${delay}ms` : "0ms",
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSlide(null);
                    setActiveIndex(index);
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  onPointerMove={handlePointerMove}
                  aria-label={item.alt}
                  className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EAF4EA] shadow-[0_8px_22px_-10px_rgba(15,23,42,0.16)] transition-all duration-500 ${EASE} hover:-translate-y-1 hover:shadow-[0_20px_38px_-14px_rgba(15,23,42,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145B2C] motion-reduce:hover:translate-y-0 ${
                    dimmed ? "opacity-60 saturate-[0.7]" : ""
                  }`}
                >
                  <div
                    className="absolute inset-x-0 -inset-y-[6%] will-change-transform motion-reduce:inset-y-0"
                    style={{
                      transform: `translate3d(0, calc(var(--parallax-y, 0px) * ${
                        index < 4 ? 1 : 0.75
                      }), 0)`,
                    }}
                  >
                    <div
                      className={`absolute inset-0 transition-[clip-path] duration-[1200ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:inset(0)] ${
                        isVisible
                          ? "[clip-path:inset(0_0_0_0)]"
                          : "[clip-path:inset(100%_0_0_0)]"
                      }`}
                      style={{
                        transitionDelay: isVisible ? `${delay + 80}ms` : "0ms",
                      }}
                    >
                      <div
                        className={`absolute inset-0 transition-transform duration-[1800ms] ${EASE} motion-reduce:scale-100 motion-reduce:transition-none ${
                          isVisible ? "scale-100" : "scale-[1.18]"
                        }`}
                        style={{
                          transitionDelay: isVisible
                            ? `${delay + 80}ms`
                            : "0ms",
                        }}
                      >
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082F1B]/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
                    style={{
                      background:
                        "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.26), transparent 70%)",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[16px] ring-1 ring-inset ring-white/0 transition-all duration-500 group-hover:ring-white/60"
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 scale-75 items-center justify-center rounded-full bg-white/95 text-[#145B2C] opacity-0 shadow-[0_8px_18px_-6px_rgba(15,23,42,0.35)] transition-all duration-500 ${EASE} group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-4 w-4"
                    >
                      <path
                        d="M12 4H16V8M8 16H4V12M16 4L11 9M4 16L9 11"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute bottom-0 left-0 h-[44px] w-full transition-all duration-1000 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:h-[64px] lg:h-[88px] ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
        style={{ transitionDelay: "700ms" }}
      >
        <g className="gallery-drift-b">
          <path
            d="M640 100 C760 96 840 84 900 74 C1080 82 1280 62 1440 58 L1440 100 Z"
            fill="#EAF4EA"
          />
          <path
            d="M900 74 C1090 70 1270 40 1440 6 L1440 58 C1280 62 1080 82 900 74 Z"
            fill="#F47B1B"
          />
        </g>
        <g className="gallery-drift-a">
          <path
            d="M0 4 C140 28 320 70 520 90 C610 98 690 100 740 100 L0 100 Z"
            fill="#157235"
          />
        </g>
      </svg>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={closeDialog}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${
            dialogShown ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-500 ${EASE} motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:transition-none ${
              dialogShown
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-3 scale-[0.97] opacity-0"
            }`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
              <div
                key={activeItem.image}
                className={`absolute inset-0 ${
                  slide === "next"
                    ? "gallery-slide-next"
                    : slide === "prev"
                      ? "gallery-slide-prev"
                      : ""
                }`}
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={closeDialog}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-all duration-300 hover:rotate-90 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hover:rotate-0"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-5 w-5"
                >
                  <path
                    d="M5 5L15 15M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => navigate(-1)}
                className="group absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-all duration-300 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                >
                  <path
                    d="M12.5 4.5L7 10L12.5 15.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => navigate(1)}
                className="group absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-all duration-300 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                >
                  <path
                    d="M7.5 4.5L13 10L7.5 15.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <div className="relative flex items-center justify-between gap-4 px-5 pb-3.5 pt-4 text-sm text-[#3F4A56]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#E3F1E5]"
              >
                <span
                  className={`block h-full bg-gradient-to-r from-[#145B2C] to-[#F47B1B] transition-[width] duration-500 ${EASE} motion-reduce:transition-none`}
                  style={{ width: `${((activeIndex + 1) / TOTAL) * 100}%` }}
                />
              </span>
              <p
                key={`caption-${activeIndex}`}
                className="gallery-tick font-medium text-[#082F1B]"
              >
                {activeItem.alt}
              </p>
              <span
                key={`count-${activeIndex}`}
                className="gallery-tick shrink-0 text-xs font-semibold tabular-nums text-[#145B2C]"
              >
                {activeIndex + 1} / {TOTAL}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
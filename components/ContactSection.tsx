"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import contentJson from "@/data/content.json";
import type {
  ContactInfoType,
  ContentData,
  FocusAreaTone,
} from "@/data/type";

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
const contactData =
  content.NexOilGas.sections.Contact.variants.NexOilGasContact1;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const CONTACT_CSS = `
@keyframes contact-sheen {
  0% { transform: translateX(-130%) skewX(-18deg); }
  100% { transform: translateX(380%) skewX(-18deg); }
}
@keyframes contact-draw {
  from { stroke-dashoffset: 1; opacity: 0; }
  15% { opacity: 1; }
  to { stroke-dashoffset: 0; opacity: 1; }
}
@keyframes contact-pop {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.contact-sheen {
  animation: contact-sheen 1.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.contact-draw {
  stroke-dasharray: 1;
  animation: contact-draw 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.contact-pop {
  animation: contact-pop 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .contact-sheen {
    display: none;
  }
  .contact-draw,
  .contact-pop {
    animation: none;
  }
}
`;

const infoToneStyles: Record<FocusAreaTone, string> = {
  green: "bg-[#127332] text-white",
  orange: "bg-[#F47B1B] text-white",
};

const inputBase = `w-full rounded-[10px] bg-white py-3 pl-11 pr-4 text-[14.5px] font-medium text-[#18181b] outline-none transition-shadow duration-300 placeholder:font-medium placeholder:text-[#4B5563] focus:ring-2 focus:ring-[#F47B1B] focus:ring-offset-2 focus:ring-offset-[#0B4D1E] motion-reduce:transition-none sm:text-[15px]`;

function revealClass(visible: boolean, hidden: string) {
  return `transition-[transform,opacity] duration-[900ms] ${EASE} motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-x-0 translate-y-0 opacity-100" : `${hidden} opacity-0`
  }`;
}

function PhoneBadgeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5 shrink-0 text-[#145B2C] sm:h-6 sm:w-6"
    >
      <path d="M4.2 3.2C3.6 3.2 3 3.7 3 4.4C3 11.4 8.6 17 15.6 17C16.3 17 16.8 16.4 16.8 15.8V13.1C16.8 12.5 16.4 12 15.8 11.9L13.1 11.4C12.6 11.3 12.1 11.5 11.8 11.9L10.7 13.1C8.8 12.1 7.9 11.2 6.9 9.3L8.1 8.2C8.5 7.9 8.7 7.4 8.6 6.9L8.1 4.2C8 3.6 7.5 3.2 6.9 3.2H4.2Z" />
    </svg>
  );
}

function ContactInfoIcon({ type }: { type: ContactInfoType }) {
  switch (type) {
    case "address":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6 sm:h-[26px] sm:w-[26px]"
        >
          <path d="M12 2.5C8.1 2.5 5 5.6 5 9.5C5 14.7 12 21.5 12 21.5C12 21.5 19 14.7 19 9.5C19 5.6 15.9 2.5 12 2.5ZM12 12.2C10.5 12.2 9.3 11 9.3 9.5C9.3 8 10.5 6.8 12 6.8C13.5 6.8 14.7 8 14.7 9.5C14.7 11 13.5 12.2 12 12.2Z" />
        </svg>
      );
    case "email":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6 sm:h-[26px] sm:w-[26px]"
        >
          <path d="M4 5.5C2.9 5.5 2 6.4 2 7.5V16.5C2 17.6 2.9 18.5 4 18.5H20C21.1 18.5 22 17.6 22 16.5V7.5C22 6.4 21.1 5.5 20 5.5H4ZM20 7.7L12 12.7L4 7.7H20ZM4 16.5V9.5L11.5 14.2C11.8 14.4 12.2 14.4 12.5 14.2L20 9.5V16.5H4Z" />
        </svg>
      );
    case "phone":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6 sm:h-[26px] sm:w-[26px]"
        >
          <path d="M5.4 3.5C4.6 3.5 4 4.1 4 4.9C4 13.2 10.8 20 19.1 20C19.9 20 20.5 19.4 20.5 18.6V15.4C20.5 14.7 20 14.1 19.3 14L16.1 13.4C15.5 13.3 14.9 13.5 14.5 14L13.2 15.4C10.9 14.2 9.8 13.1 8.6 10.8L10 9.5C10.5 9.1 10.7 8.5 10.6 7.9L10 4.7C9.9 4 9.3 3.5 8.6 3.5H5.4Z" />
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

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleFieldChange = (field: keyof typeof formValues, value: string) => {
    setSubmitted(false);
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setFormValues({ name: "", email: "", subject: "", message: "" });
  };

  const prefixWordCount = contactData.headingPrefix
    .split(" ")
    .filter(Boolean).length;

  return (
    <section
      id="contact-us"
      ref={sectionRef}
      aria-labelledby="contact-section-heading"
      className={`${bodyFont.className} relative w-full scroll-mt-20 overflow-hidden bg-[#F9FBFA]`}
    >
      <style>{CONTACT_CSS}</style>

      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-10 sm:py-14 md:py-18 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div
            className={`${headingFont.className} relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#E3F1E5] px-5 py-2 text-[16px] font-bold tracking-[-0.01em] text-[#145B2C] sm:px-7 sm:py-2.5 sm:text-[19px] lg:text-[20px] ${revealClass(
              isVisible,
              "translate-y-4"
            )}`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent ${
                isVisible ? "contact-sheen" : "opacity-0"
              }`}
              style={{ animationDelay: "700ms" }}
            />
            <PhoneBadgeIcon />
            <span>{contactData.badgeText}</span>
          </div>

          <h2
            id="contact-section-heading"
            className={`${headingFont.className} relative mt-4 inline-block max-w-full text-balance text-[28px] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#0B4220] sm:text-[36px] lg:text-[44px]`}
          >
            <RiseWords
              text={contactData.headingPrefix}
              visible={isVisible}
              delay={120}
            />{" "}
            <RiseWords
              text={contactData.headingHighlight}
              visible={isVisible}
              delay={120 + prefixWordCount * 70}
              accent
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 36 32"
              fill="none"
              className={`pointer-events-none absolute -right-9 -top-4 hidden h-7 w-8 text-[#F47B1B] sm:block lg:-right-11 lg:-top-6 lg:h-9 lg:w-10 ${
                isVisible ? "" : "opacity-0"
              }`}
            >
              <path
                d="M7 18L5 6"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                pathLength={1}
                className={isVisible ? "contact-draw" : undefined}
                style={{ animationDelay: "900ms" }}
              />
              <path
                d="M15 21L23 11"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                pathLength={1}
                className={isVisible ? "contact-draw" : undefined}
                style={{ animationDelay: "1020ms" }}
              />
              <path
                d="M18 28L31 24"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                pathLength={1}
                className={isVisible ? "contact-draw" : undefined}
                style={{ animationDelay: "1140ms" }}
              />
            </svg>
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
            className={`mt-5 max-w-[640px] text-[15px] font-normal leading-[1.6] text-[#2F3A4A] transition-[transform,opacity,filter] duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:transition-none sm:text-[17px] lg:text-[18px] ${
              isVisible
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-3 opacity-0 blur-[3px]"
            }`}
            style={{ transitionDelay: isVisible ? "560ms" : "0ms" }}
          >
            <span className="block text-balance">
              {contactData.subtitleLine1}
            </span>
            <span className="block text-balance">
              {contactData.subtitleLine2}
            </span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-11 lg:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,8fr)] lg:gap-8">
          <div
            className={`h-full ${revealClass(isVisible, "translate-y-6")}`}
            style={{ transitionDelay: isVisible ? "640ms" : "0ms" }}
          >
            <div
              className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-zinc-100 bg-white shadow-[0_14px_36px_-12px_rgba(15,23,42,0.14)] transition-shadow duration-500 ${EASE} hover:shadow-[0_22px_48px_-14px_rgba(15,23,42,0.2)] motion-reduce:transition-none`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E3F1E5] sm:aspect-[16/7] lg:aspect-[314/100]">
                <div
                  className={`absolute inset-0 transition-[clip-path] duration-[1300ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:inset(0)] ${
                    isVisible
                      ? "[clip-path:inset(0_0_0_0)]"
                      : "[clip-path:inset(0_100%_0_0)]"
                  }`}
                  style={{ transitionDelay: isVisible ? "720ms" : "0ms" }}
                >
                  <div
                    className={`absolute inset-0 transition-transform duration-[1800ms] ${EASE} motion-reduce:scale-100 motion-reduce:transition-none ${
                      isVisible ? "scale-100" : "scale-[1.14]"
                    }`}
                    style={{ transitionDelay: isVisible ? "720ms" : "0ms" }}
                  >
                    <div
                      className="absolute inset-x-0 -inset-y-[6%] will-change-transform motion-reduce:inset-y-0"
                      style={{
                        transform: "translate3d(0, var(--parallax-y, 0px), 0)",
                      }}
                    >
                      <Image
                        src={contactData.image}
                        alt={contactData.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        className="object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-center px-6 py-3 sm:px-10 sm:py-4">
                {contactData.infoItems.map((item, index) => {
                  const delay = 880 + index * 110;

                  return (
                    <Fragment key={item.title}>
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className={`block h-px w-full origin-left bg-zinc-200/80 transition-transform duration-[1000ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                            isVisible ? "scale-x-100" : "scale-x-0"
                          }`}
                          style={{
                            transitionDelay: isVisible
                              ? `${delay - 60}ms`
                              : "0ms",
                          }}
                        />
                      )}
                      <div
                        className={revealClass(isVisible, "translate-y-4")}
                        style={{
                          transitionDelay: isVisible ? `${delay}ms` : "0ms",
                        }}
                      >
                        <div className="group/item flex items-center gap-4 py-4 sm:gap-5 sm:py-5">
                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] shadow-sm transition-transform duration-300 ${EASE} group-hover/item:-translate-y-0.5 group-hover/item:scale-105 group-active/item:scale-105 motion-reduce:transition-none motion-reduce:group-hover/item:translate-y-0 motion-reduce:group-hover/item:scale-100 motion-reduce:group-active/item:scale-100 sm:h-[54px] sm:w-[54px] ${infoToneStyles[item.tone]}`}
                          >
                            <ContactInfoIcon type={item.type} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3
                              className={`${headingFont.className} text-[18px] font-extrabold leading-snug tracking-[-0.01em] text-[#0D4A22] sm:text-[20px]`}
                            >
                              {item.title}
                            </h3>
                            <div className="mt-1 text-[14px] leading-[1.5] text-[#374151] sm:text-[15.5px]">
                              {item.lines.map((line) =>
                                line.href ? (
                                  <a
                                    key={line.text}
                                    href={line.href}
                                    className="block break-words py-0.5 transition-colors duration-200 hover:text-[#127332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145B2C] motion-reduce:transition-none"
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
                      </div>
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className={`h-full ${revealClass(isVisible, "translate-y-6")}`}
            style={{ transitionDelay: isVisible ? "720ms" : "0ms" }}
          >
            <div className="flex h-full flex-col justify-between rounded-[22px] bg-[#0B4D1E] p-6 shadow-[0_18px_42px_-14px_rgba(11,77,30,0.42)] sm:p-9 lg:p-10">
              <div>
                <h3
                  className={`${headingFont.className} text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[30px] lg:text-[34px] ${revealClass(
                    isVisible,
                    "translate-y-3"
                  )}`}
                  style={{ transitionDelay: isVisible ? "860ms" : "0ms" }}
                >
                  {contactData.form.title}
                </h3>
                <span
                  aria-hidden="true"
                  className={`mt-3 block h-[3px] w-16 origin-left rounded-full bg-[#F47B1B] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none sm:w-20 ${
                    isVisible ? "scale-x-100" : "scale-x-0"
                  }`}
                  style={{ transitionDelay: isVisible ? "1000ms" : "0ms" }}
                />

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div
                      className={revealClass(isVisible, "translate-y-4")}
                      style={{ transitionDelay: isVisible ? "960ms" : "0ms" }}
                    >
                      <label className="group/field relative block">
                        <span className="sr-only">
                          {contactData.form.namePlaceholder}
                        </span>
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#1B7A36] transition-colors duration-300 group-focus-within/field:text-[#F47B1B] motion-reduce:transition-none">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            fill="none"
                            className="h-[18px] w-[18px]"
                          >
                            <circle
                              cx="10"
                              cy="6.5"
                              r="3"
                              stroke="currentColor"
                              strokeWidth="1.6"
                            />
                            <path
                              d="M4.2 16.5C4.2 13.7 6.8 11.8 10 11.8C13.2 11.8 15.8 13.7 15.8 16.5"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                        <input
                          type="text"
                          name="name"
                          autoComplete="name"
                          required
                          value={formValues.name}
                          onChange={(event) =>
                            handleFieldChange("name", event.target.value)
                          }
                          placeholder={contactData.form.namePlaceholder}
                          className={`${inputBase} min-h-[48px]`}
                        />
                      </label>
                    </div>

                    <div
                      className={revealClass(isVisible, "translate-y-4")}
                      style={{ transitionDelay: isVisible ? "1040ms" : "0ms" }}
                    >
                      <label className="group/field relative block">
                        <span className="sr-only">
                          {contactData.form.emailPlaceholder}
                        </span>
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#1B7A36] transition-colors duration-300 group-focus-within/field:text-[#F47B1B] motion-reduce:transition-none">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            fill="none"
                            className="h-[18px] w-[18px]"
                          >
                            <rect
                              x="2.5"
                              y="4.2"
                              width="15"
                              height="11.6"
                              rx="2"
                              stroke="currentColor"
                              strokeWidth="1.6"
                            />
                            <path
                              d="M3.5 5.5L10 10.5L16.5 5.5"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <input
                          type="email"
                          name="email"
                          autoComplete="email"
                          required
                          value={formValues.email}
                          onChange={(event) =>
                            handleFieldChange("email", event.target.value)
                          }
                          placeholder={contactData.form.emailPlaceholder}
                          className={`${inputBase} min-h-[48px]`}
                        />
                      </label>
                    </div>
                  </div>

                  <div
                    className={revealClass(isVisible, "translate-y-4")}
                    style={{ transitionDelay: isVisible ? "1120ms" : "0ms" }}
                  >
                    <label className="group/field relative block">
                      <span className="sr-only">
                        {contactData.form.subjectPlaceholder}
                      </span>
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#1B7A36] transition-colors duration-300 group-focus-within/field:text-[#F47B1B] motion-reduce:transition-none">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-[18px] w-[18px]"
                        >
                          <path
                            d="M13.8 3.6L16.4 6.2L7.1 15.5L3.5 16.5L4.5 12.9L13.8 3.6Z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <input
                        type="text"
                        name="subject"
                        required
                        value={formValues.subject}
                        onChange={(event) =>
                          handleFieldChange("subject", event.target.value)
                        }
                        placeholder={contactData.form.subjectPlaceholder}
                        className={`${inputBase} min-h-[48px]`}
                      />
                    </label>
                  </div>

                  <div
                    className={revealClass(isVisible, "translate-y-4")}
                    style={{ transitionDelay: isVisible ? "1200ms" : "0ms" }}
                  >
                    <label className="group/field relative block">
                      <span className="sr-only">
                        {contactData.form.messagePlaceholder}
                      </span>
                      <span className="pointer-events-none absolute left-4 top-[15px] text-[#1B7A36] transition-colors duration-300 group-focus-within/field:text-[#F47B1B] motion-reduce:transition-none">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-[18px] w-[18px]"
                        >
                          <path
                            d="M3.2 4.5C3.2 3.8 3.8 3.2 4.5 3.2H15.5C16.2 3.2 16.8 3.8 16.8 4.5V12.5C16.8 13.2 16.2 13.8 15.5 13.8H7.8L4.2 16.8V13.8H4.5C3.8 13.8 3.2 13.2 3.2 12.5V4.5Z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <circle
                            cx="7.3"
                            cy="8.5"
                            r="0.8"
                            fill="currentColor"
                          />
                          <circle
                            cx="10"
                            cy="8.5"
                            r="0.8"
                            fill="currentColor"
                          />
                          <circle
                            cx="12.7"
                            cy="8.5"
                            r="0.8"
                            fill="currentColor"
                          />
                        </svg>
                      </span>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formValues.message}
                        onChange={(event) =>
                          handleFieldChange("message", event.target.value)
                        }
                        placeholder={contactData.form.messagePlaceholder}
                        className={`${inputBase} min-h-[150px] resize-y py-3.5 lg:min-h-[168px]`}
                      />
                    </label>
                  </div>

                  <div
                    className={`pt-2 ${revealClass(isVisible, "translate-y-4")}`}
                    style={{ transitionDelay: isVisible ? "1300ms" : "0ms" }}
                  >
                    <button
                      type="submit"
                      className={`${headingFont.className} group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-[#F47B1B] px-8 py-3.5 text-[16px] font-bold text-white shadow-[0_10px_22px_-6px_rgba(244,123,27,0.5)] transition-[transform,box-shadow,background-color] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#EA6D0C] hover:shadow-[0_16px_28px_-8px_rgba(244,123,27,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:w-auto`}
                    >
                      <span>{contactData.form.submitText}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        className={`h-5 w-5 transition-transform duration-300 ${EASE} group-hover:translate-x-1 group-active:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-active:translate-x-0`}
                      >
                        <path
                          d="M4.2 10H15.8M11.2 5.4L15.8 10L11.2 14.6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  <div role="status" aria-live="polite">
                    {submitted && (
                      <p className="contact-pop rounded-lg bg-white/10 px-4 py-2.5 text-[13.5px] font-medium text-white">
                        {contactData.form.successMessage}
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
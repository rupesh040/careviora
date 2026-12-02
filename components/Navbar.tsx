"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Albert_Sans } from "next/font/google";
import contentJson from "@/data/content.json";
import type { ContentData, NavLink } from "@/data/type";

const sans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const content = contentJson as ContentData;
const headerData = content.NexOilGas.sections.Header.variants.NexOilGasHeader1;

const NAV_CSS = `
@keyframes nx-header {
  from { opacity: 0; transform: translateY(-14px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes nx-rise {
  from { opacity: 0; transform: translateY(-8px); filter: blur(3px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}
.nx-header {
  animation: nx-header 0.7s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}
.nx-rise {
  animation: nx-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  animation-delay: calc(var(--i, 0) * 55ms + 140ms);
}
@media (prefers-reduced-motion: reduce) {
  .nx-header,
  .nx-rise {
    animation: none;
  }
  .nx-motion,
  .nx-motion * {
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`;

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

function extractSectionId(href: string): string | null {
  if (href.startsWith("#")) {
    return href.slice(1);
  }
  if (href.startsWith("/#")) {
    return href.slice(2);
  }
  return null;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function resolveLinkActive(
  link: NavLink,
  pathname: string | null,
  activeHash: string
): boolean {
  const sectionId = extractSectionId(link.href);
  if (sectionId) {
    if (pathname === "/" || !pathname) {
      return activeHash === sectionId;
    }
    return false;
  }
  if (!pathname) {
    return Boolean(link.active);
  }
  if (link.href === "/") {
    return pathname === "/";
  }
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

function DesktopLinksView({
  links,
  button,
  buttonHref,
  pathname,
  activeHash,
  onAnchorClick,
}: {
  links: NavLink[];
  button: string;
  buttonHref: string;
  pathname: string | null;
  activeHash: string;
  onAnchorClick: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const buttonSectionId = extractSectionId(buttonHref);
  const buttonActive = Boolean(
    buttonSectionId &&
      (pathname === "/" || !pathname) &&
      activeHash === buttonSectionId
  );

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-[clamp(14px,2.2vw,34px)] md:flex"
    >
      {links.map((link, index) => {
        const active = resolveLinkActive(link, pathname, activeHash);
        const isHash = link.href.startsWith("#") || link.href.startsWith("/#");
        const resolvedHref = link.href.startsWith("#")
          ? `/${link.href}`
          : link.href;
        return (
          <Link
            key={link.href}
            href={resolvedHref}
            scroll={!isHash}
            onClick={(event) => onAnchorClick(event, link.href)}
            aria-current={active ? "page" : undefined}
            style={stagger(index + 1)}
            className={`nx-rise group relative whitespace-nowrap py-1.5 text-[length:clamp(14px,1.35vw,17.5px)] font-medium leading-none tracking-normal transition-[color,transform] duration-300 ease-out hover:-translate-y-px ${
              active
                ? "text-[#156129]"
                : "text-[#18181b] hover:text-[#156129]"
            }`}
          >
            <span>{link.name}</span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#156129] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
        );
      })}
      <Link
        href={buttonHref.startsWith("#") ? `/${buttonHref}` : buttonHref}
        scroll={!(buttonHref.startsWith("#") || buttonHref.startsWith("/#"))}
        onClick={(event) => onAnchorClick(event, buttonHref)}
        aria-current={buttonActive ? "page" : undefined}
        style={stagger(links.length + 1)}
        className={`nx-rise group relative whitespace-nowrap py-1.5 text-[length:clamp(14px,1.35vw,17.5px)] font-medium leading-none tracking-normal transition-[color,transform] duration-300 ease-out hover:-translate-y-px ${
          buttonActive
            ? "text-[#156129]"
            : "text-[#18181b] hover:text-[#156129]"
        }`}
      >
        <span>{button}</span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#156129] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            buttonActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </Link>
    </nav>
  );
}

function DesktopLinks({
  links,
  button,
  buttonHref,
  activeHash,
  onAnchorClick,
}: {
  links: NavLink[];
  button: string;
  buttonHref: string;
  activeHash: string;
  onAnchorClick: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const pathname = usePathname();
  return (
    <DesktopLinksView
      links={links}
      button={button}
      buttonHref={buttonHref}
      pathname={pathname}
      activeHash={activeHash}
      onAnchorClick={onAnchorClick}
    />
  );
}

function MobileLinks({
  links,
  button,
  buttonHref,
  open,
  activeHash,
  onAnchorClick,
}: {
  links: NavLink[];
  button: string;
  buttonHref: string;
  open: boolean;
  activeHash: string;
  onAnchorClick: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const pathname = usePathname();

  const itemMotion = (index: number) => ({
    className: `transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
    }`,
    style: { transitionDelay: open ? `${60 + index * 35}ms` : "0ms" },
  });

  const buttonSectionId = extractSectionId(buttonHref);
  const buttonActive = Boolean(
    buttonSectionId &&
      (pathname === "/" || !pathname) &&
      activeHash === buttonSectionId
  );

  return (
    <nav
      aria-label="Mobile navigation"
      className="flex max-h-[75vh] flex-col gap-1 overflow-y-auto border-t border-zinc-100 px-6 pb-5 pt-3 sm:px-10"
    >
      {links.map((link, index) => {
        const active = resolveLinkActive(link, pathname, activeHash);
        const motion = itemMotion(index);
        const isHash = link.href.startsWith("#") || link.href.startsWith("/#");
        const resolvedHref = link.href.startsWith("#")
          ? `/${link.href}`
          : link.href;
        return (
          <div key={link.href} className={motion.className} style={motion.style}>
            <Link
              href={resolvedHref}
              scroll={!isHash}
              onClick={(event) => onAnchorClick(event, link.href)}
              aria-current={active ? "page" : undefined}
              className={`block rounded-md px-2 py-2.5 text-[15px] font-medium tracking-normal transition-colors duration-200 ${
                active
                  ? "bg-[#156129]/[0.06] text-[#156129]"
                  : "text-[#18181b] hover:bg-zinc-50 hover:text-[#156129]"
              }`}
            >
              {link.name}
            </Link>
          </div>
        );
      })}
      <div
        className={itemMotion(links.length).className}
        style={itemMotion(links.length).style}
      >
        <Link
          href={buttonHref.startsWith("#") ? `/${buttonHref}` : buttonHref}
          scroll={!(buttonHref.startsWith("#") || buttonHref.startsWith("/#"))}
          onClick={(event) => onAnchorClick(event, buttonHref)}
          aria-current={buttonActive ? "page" : undefined}
          className={`mt-1 block rounded-md px-2 py-2.5 text-[15px] font-medium tracking-normal transition-colors duration-200 ${
            buttonActive
              ? "bg-[#156129]/[0.06] text-[#156129]"
              : "text-[#18181b] hover:bg-zinc-50 hover:text-[#156129]"
          }`}
        >
          {button}
        </Link>
      </div>
    </nav>
  );
}

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const scrollFrameRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("home");

  const smoothScrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return false;
    }

    if (scrollFrameRef.current) {
      cancelAnimationFrame(scrollFrameRef.current);
      scrollFrameRef.current = 0;
    }

    const headerHeight = headerRef.current?.offsetHeight ?? 76;
    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerHeight + 4
    );

    setActiveHash(sectionId);
    window.history.pushState(null, "", `#${sectionId}`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: targetTop, behavior: "auto" });
      return true;
    }

    const startY = window.scrollY;
    const delta = targetTop - startY;
    if (Math.abs(delta) < 2) {
      return true;
    }

    isProgrammaticScrollRef.current = true;
    const duration = Math.min(850, Math.max(480, Math.abs(delta) * 0.25));
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo({
        top: startY + delta * easeInOutCubic(progress),
        behavior: "instant" as ScrollBehavior,
      });
      if (progress < 1) {
        scrollFrameRef.current = requestAnimationFrame(step);
      } else {
        scrollFrameRef.current = 0;
        isProgrammaticScrollRef.current = false;
      }
    };

    scrollFrameRef.current = requestAnimationFrame(step);
    return true;
  }, []);

  const handleAnchorClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      setMobileMenuOpen(false);
      const sectionId = extractSectionId(href);
      if (!sectionId) {
        return;
      }

      if (smoothScrollToSection(sectionId)) {
        event.preventDefault();
      }
    },
    [smoothScrollToSection]
  );

  useEffect(() => {
    const trackedIds = [
      ...headerData.links.map((link) => extractSectionId(link.href)),
      extractSectionId(headerData.buttonHref),
    ].filter((id): id is string => Boolean(id));

    let spyFrame = 0;

    const updateScrollState = () => {
      spyFrame = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 12);

      if (isProgrammaticScrollRef.current) {
        return;
      }

      const offset = (headerRef.current?.offsetHeight ?? 76) + 120;
      let currentId = trackedIds[0] ?? "home";
      let bestTop = -Infinity;

      for (const id of trackedIds) {
        const element = document.getElementById(id);
        if (!element) {
          continue;
        }
        const top = element.getBoundingClientRect().top;
        if (top <= offset && top > bestTop) {
          bestTop = top;
          currentId = id;
        }
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 120;
      if (nearBottom && trackedIds.length > 0) {
        currentId = trackedIds[trackedIds.length - 1];
      }

      setActiveHash(currentId);
    };

    const onScroll = () => {
      if (!spyFrame) {
        spyFrame = requestAnimationFrame(updateScrollState);
      }
    };

    spyFrame = requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (spyFrame) {
        cancelAnimationFrame(spyFrame);
      }
      if (scrollFrameRef.current) {
        cancelAnimationFrame(scrollFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`${sans.className} nx-header nx-motion sticky top-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? "border-b border-zinc-200/80 bg-white/90 shadow-[0_6px_24px_-6px_rgba(0,0,0,0.07)] backdrop-blur-md"
          : "border-b border-transparent bg-white"
      }`}
    >
      <style dangerouslySetInnerHTML={{ __html: NAV_CSS }} />

      <div
        className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-10 lg:px-12 ${
          isScrolled ? "py-1.5" : "py-[3px]"
        }`}
      >
        <Link
          href="/#home"
          scroll={false}
          onClick={(event) => handleAnchorClick(event, "#home")}
          style={stagger(0)}
          className="nx-rise flex shrink-0 origin-left items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
        >
          <Image
            src={headerData.logo}
            alt={headerData.logoAlt}
            width={1086}
            height={362}
            priority
            className={`w-auto object-contain transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isScrolled
                ? "h-[clamp(46px,5.4vw,68px)]"
                : "h-[clamp(56px,7vw,90px)]"
            }`}
          />
        </Link>

        <Suspense
          fallback={
            <DesktopLinksView
              links={headerData.links}
              button={headerData.button}
              buttonHref={headerData.buttonHref}
              pathname={null}
              activeHash={activeHash}
              onAnchorClick={handleAnchorClick}
            />
          }
        >
          <DesktopLinks
            links={headerData.links}
            button={headerData.button}
            buttonHref={headerData.buttonHref}
            activeHash={activeHash}
            onAnchorClick={handleAnchorClick}
          />
        </Suspense>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          style={stagger(1)}
          className="nx-rise inline-flex h-10 w-10 items-center justify-center rounded-md text-[#18181b] transition-colors duration-200 hover:bg-zinc-100 active:scale-95 md:hidden"
        >
          <span className="flex h-4 w-5 flex-col justify-between">
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition-[opacity,transform] duration-300 ${
                mobileMenuOpen
                  ? "scale-x-0 opacity-0"
                  : "scale-x-100 opacity-100"
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`grid overflow-hidden bg-white/95 backdrop-blur-md transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <Suspense fallback={null}>
            <MobileLinks
              links={headerData.links}
              button={headerData.button}
              buttonHref={headerData.buttonHref}
              open={mobileMenuOpen}
              activeHash={activeHash}
              onAnchorClick={handleAnchorClick}
            />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

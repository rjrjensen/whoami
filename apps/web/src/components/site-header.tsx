"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { pageHref, PAGES, parsePath, turnType, type PageId } from "@/lib/pages";
import { VARIANTS } from "@/lib/resume";
import { MobileMenu } from "./mobile-menu";

const NAV = PAGES.filter((p) => p.id !== "home");
const VERSION_MENU = "version-menu";

// Lives in the root layout so it stays mounted (and still) while pages turn below it. On pages outside the book
// (e.g. 404), links are plain navigations.
export function SiteHeader({ name }: { name: string }) {
  const pathname = usePathname();
  const { variant, page } = parsePath(pathname);
  const menu = useRef<HTMLDivElement>(null);
  // The header stays mounted across page turns, so close the version menu after each navigation.
  useEffect(() => {
    if (menu.current?.matches(":popover-open")) menu.current.hidePopover();
  }, [pathname]);
  const turn = (to: PageId) => (page && page !== to ? [turnType(page, to)] : undefined);
  const links = NAV.map((n) => ({
    ...n,
    href: pageHref(variant, n.id),
    current: n.id === page,
    types: turn(n.id),
  }));
  // Same page in each resume version, e.g. /manager/skills → /lead/skills.
  const versions = VARIANTS.map((o) => ({ ...o, href: pageHref(o.id, page ?? "home"), current: o.id === variant }));
  const versionLink = (o: (typeof versions)[number]) => ({
    href: o.href,
    "aria-current": o.current ? ("page" as const) : undefined,
    "data-track": o.current ? undefined : "version_switch",
    "data-from": variant,
    "data-to": o.id,
  });

  return (
    // Named so it stays put while the page below it turns.
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href={pageHref(variant, "home")}
          transitionTypes={turn("home")}
          aria-current={page === "home" ? "page" : undefined}
          className="flex min-h-11 items-center font-display text-xl tracking-tight"
        >
          {name}
        </Link>
        <nav aria-label="Pages" className="ml-auto hidden lg:block">
          <ul className="flex gap-1 text-sm">
            {links.map((n) => (
              <li key={n.id}>
                <Link
                  href={n.href}
                  transitionTypes={n.types}
                  aria-current={n.current ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-md px-3 transition-colors hover:bg-surface-2 hover:text-ink ${n.current ? "bg-surface-2 text-ink" : "text-muted"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <button
            type="button"
            popoverTarget={VERSION_MENU}
            className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface pl-4 pr-3 text-sm transition-colors hover:border-accent"
          >
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">Viewing as</span>
            <span className="font-medium">{versions.find((o) => o.current)!.label}</span>
            <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 text-muted">
              <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {/* Top-layer popover: closes on Escape or a click outside, and after each navigation (below). Pinned under the
              header's right edge, which sits on the max-w-6xl container. */}
          <div
            id={VERSION_MENU}
            ref={menu}
            popover="auto"
            className="fixed inset-auto right-[max(1rem,calc((100vw-72rem)/2+1.5rem))] top-[4.5rem] m-0 w-80 rounded-2xl border border-line bg-surface p-2 text-ink shadow-xl"
          >
            <nav aria-label="Switch resume version">
              <p className="px-3 pb-1 pt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">Show this page as</p>
              <ul>
                {versions.map((o) => (
                  <li key={o.id}>
                    <Link
                      {...versionLink(o)}
                      className={`block rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-2 ${o.current ? "bg-accent-soft" : ""}`}
                    >
                      <span className="flex items-center justify-between gap-3 font-medium">
                        {o.label}
                        {o.current && <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">Viewing</span>}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{o.blurb}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <MobileMenu>
          <div className="absolute right-0 mt-2 w-56 rounded-lg border border-line bg-surface p-2 shadow-lg">
            <nav aria-label="Pages">
              <ul>
                {links.map((n) => (
                  <li key={n.id}>
                    <Link
                      href={n.href}
                      transitionTypes={n.types}
                      aria-current={n.current ? "page" : undefined}
                      className={`block rounded-md px-3 py-3 text-sm hover:bg-surface-2 ${n.current ? "bg-surface-2 font-medium" : ""}`}
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Switch resume version" className="mt-2 border-t border-line pt-2">
              <p className="px-3 pb-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">Viewing as</p>
              <ul>
                {versions.map((o) => (
                  <li key={o.id}>
                    <Link {...versionLink(o)} className={`block rounded-md px-3 py-3 text-sm hover:bg-surface-2 ${o.current ? "bg-surface-2 font-medium" : ""}`}>
                      {o.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </MobileMenu>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarRange,
  Map,
  MoveUpRight,
  Sparkles,
  X,
} from "lucide-react";
import clsx from "clsx";
import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

import { AutoMedia } from "@/components/auto-media";
import type { DeckData } from "@/content/mall-of-america";

type ExperienceShellProps = {
  deck: DeckData;
};

type ChapterItem = {
  id: string;
  label: string;
  title: string;
};

export function ExperienceShell({ deck }: ExperienceShellProps) {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("intro");
  const [activeVenue, setActiveVenue] = useState(deck.events.venues[0].name);
  const [activeSponsorshipTier, setActiveSponsorshipTier] = useState(deck.sponsorship.tiers[0].id);
  const [actionRailExpanded, setActionRailExpanded] = useState(true);
  const deferredActiveSection = useDeferredValue(activeSection);
  const chapterItems = useMemo<ChapterItem[]>(
    () => [
      {
        id: "intro",
        label: "Intro",
        title: "Scale, ambition, and first impression",
      },
      ...deck.sections.map((section) => ({
        id: section.id,
        label: section.label,
        title: section.title,
      })),
      {
        id: "sponsorship-deep-dive",
        label: "Sponsorship Tiers",
        title: deck.sponsorship.title,
      },
      {
        id: "events",
        label: "Events Module",
        title: deck.events.title,
      },
      {
        id: "cta",
        label: "Action",
        title: deck.closing.title,
      },
    ],
    [deck.closing.title, deck.events.title, deck.sponsorship.title, deck.sections],
  );
  const activeChapterLabel =
    chapterItems.find((chapter) => chapter.id === deferredActiveSection)?.label ?? "Deck";

  useEffect(() => {
    const elements = chapterItems
      .map((chapter) => document.getElementById(chapter.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio)[0];

        if (mostVisibleEntry) {
          startTransition(() => {
            setActiveSection(mostVisibleEntry.target.id);
          });
        }
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0.2, 0.4, 0.65],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [chapterItems]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "#intro .glass-panel > *",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
      
      gsap.fromTo(
        "#intro .metric-chip",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.5 }
      );

      gsap.fromTo(
        "#intro .ambient-orb",
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, stagger: 0.2, ease: "power2.out" }
      );

      const sections = gsap.utils.toArray<HTMLElement>(".section-shell");
      sections.forEach((section) => {
        if (section.id === "intro") return;

        const contentNodes = section.querySelectorAll(
          ".kicker, h2, p, .glass-panel, .metric-chip, a, button, .relative"
        );
        
        gsap.fromTo(
          contentNodes,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [chapterItems]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");

      if (!hash) {
        return;
      }

      const target = document.getElementById(hash);

      if (!target) {
        return;
      }

      target.scrollIntoView({ behavior: "smooth", block: "start" });
      startTransition(() => {
        setActiveSection(hash);
        setOverlayOpen(false);
      });
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = overlayOpen ? "hidden" : "";
    document.body.style.overflow = overlayOpen ? "hidden" : "";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  useEffect(() => {
    if (!overlayOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOverlayOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [overlayOpen]);

  const jumpToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);

    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${sectionId}`);

    startTransition(() => {
      setActiveSection(sectionId);
      setOverlayOpen(false);
    });
  };

  return (
    <div className="deck-shell">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-6">
        <div className="glass-panel pointer-events-auto mx-auto flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-3 text-sm text-[var(--ink)]">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(29,56,56,0.92)] text-[var(--sand)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[var(--storm)]">
                {deck.property}
              </p>
              <p className="truncate text-sm text-[rgba(32,24,22,0.75)]">
                Active chapter: {activeChapterLabel}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              className="rounded-full border border-[rgba(32,24,22,0.1)] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-white"
            >
              Deck Map
            </button>
            <button
              type="button"
              onClick={() => jumpToSection("cta")}
              className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              <span className="md:hidden">CTA</span>
              <span className="hidden md:inline">Take Action</span>
            </button>
          </div>
        </div>
      </div>

      {overlayOpen ? (
        <div className="fixed inset-0 z-50 bg-[rgba(19,14,12,0.72)] p-4 backdrop-blur-md">
          <div className="glass-panel mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] p-6 md:p-8">
            <div className="flex shrink-0 items-start justify-between gap-4">
              <div>
                <p className="kicker">Non-linear navigation</p>
                <h2 className="mt-3 max-w-2xl font-display text-4xl leading-none md:text-6xl">
                  Choose the path that closes the deal.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOverlayOpen(false)}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(32,24,22,0.08)] bg-white/70"
                aria-label="Close deck map"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 grid gap-4 overflow-y-auto pb-6 pr-2 md:grid-cols-2">
              {chapterItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToSection(item.id)}
                  className={clsx(
                    "rounded-[1.75rem] border p-5 text-left transition",
                    deferredActiveSection === item.id
                      ? "border-[rgba(143,93,53,0.28)] bg-[rgba(170,108,61,0.12)]"
                      : "border-[rgba(32,24,22,0.08)] bg-white/60 hover:bg-white/80",
                  )}
                >
                  <p className="kicker">{item.label}</p>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight">{item.title}</h3>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <main className="overflow-x-clip">
        <section id="intro" className="section-shell">
          <div className="section-frame grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="relative">
              <div className="ambient-orb left-5 top-10 h-20 w-20 bg-[rgba(170,108,61,0.34)]" />
              <div className="ambient-orb left-[7.5rem] top-[10.5rem] h-16 w-16 bg-[rgba(29,56,56,0.22)]" />
              <div className="ambient-orb left-20 top-[18rem] h-28 w-28 bg-[rgba(239,228,209,0.9)]" />

              <div className="glass-panel relative overflow-hidden rounded-[2.25rem] px-6 py-8 md:px-8 md:py-10">
                <p className="kicker">{deck.hero.eyebrow}</p>
                <div className="mt-5 flex items-center gap-3 text-sm text-[rgba(32,24,22,0.72)]">
                  <Map className="h-4 w-4" />
                  <span>{deck.location}</span>
                </div>
                <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.92] md:text-7xl">
                  {deck.hero.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[rgba(32,24,22,0.82)] md:text-xl">
                  {deck.hero.subtitle}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-8 text-[rgba(32,24,22,0.68)]">
                  {deck.hero.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToSection("why-here")}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--sand)]"
                  >
                    Enter the deck
                    <MoveUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToSection("events")}
                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(32,24,22,0.12)] bg-white/70 px-5 py-3 text-sm font-semibold"
                  >
                    Jump to events module
                    <CalendarRange className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {deck.hero.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="metric-chip rounded-[1.4rem] px-4 py-4 shadow-[0_16px_36px_rgba(24,16,13,0.08)]"
                  >
                    <p className="text-3xl font-semibold md:text-4xl">{metric.value}</p>
                    <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-[rgba(70,87,91,0.9)]">
                      {metric.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[rgba(32,24,22,0.66)]">
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:pl-8">
              <AutoMedia
                alt={deck.hero.posterAlt}
                posterSrc={deck.hero.posterSrc}
                mediaSrc={deck.hero.mediaSrc}
                className="min-h-[32rem] lg:min-h-[42rem]"
                priority
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/12 bg-[rgba(15,11,9,0.58)] px-5 py-5 text-[var(--sand)] shadow-[0_18px_40px_rgba(10,8,7,0.24)] backdrop-blur-xl md:right-10">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[rgba(247,240,228,0.76)]">
                  What the first screen should communicate
                </p>
                <div className="mt-4 grid gap-3 text-sm text-[rgba(247,240,228,0.86)] sm:grid-cols-3">
                  <p>Destination-scale footfall</p>
                  <p>Entertainment-powered dwell time</p>
                  <p>Commercial paths that extend beyond leasing</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {deck.sections.map((section, index) => (
          <section id={section.id} key={section.id} className="section-shell">
            <div className="section-frame">
              <div className="soft-rule" />
              <div className="grid gap-8 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
                <div className={clsx(index % 2 === 1 && "lg:order-2")}>
                  <p className="kicker">{section.kicker}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[rgba(70,87,91,0.88)]">
                    <span>{section.label}</span>
                    <span className="h-1 w-1 rounded-full bg-[rgba(143,93,53,0.7)]" />
                    <span>{deck.location}</span>
                  </div>
                  <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[0.96] md:text-6xl">
                    {section.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-8 text-[rgba(32,24,22,0.82)]">
                    {section.summary}
                  </p>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[rgba(32,24,22,0.68)]">
                    {section.body}
                  </p>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {section.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="glass-panel rounded-[1.5rem] px-4 py-4 text-sm leading-7 text-[rgba(32,24,22,0.76)]"
                      >
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={clsx(index % 2 === 1 && "lg:order-1")}>
                  <div className="relative">
                    <AutoMedia
                      alt={section.imageAlt}
                      posterSrc={section.imageSrc}
                      mediaSrc={section.mediaSrc}
                      className="min-h-[24rem] rounded-[2rem]"
                    />
                    <div className="absolute bottom-5 left-5 right-5 rounded-[1.6rem] border border-white/12 bg-[rgba(15,11,9,0.58)] px-5 py-5 text-[var(--sand)] shadow-[0_18px_40px_rgba(10,8,7,0.24)] backdrop-blur-xl md:max-w-[24rem]">
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[rgba(247,240,228,0.76)]">
                        {section.statLabel}
                      </p>
                      <p className="mt-2 text-4xl font-semibold">{section.statValue}</p>
                      <p className="mt-3 text-sm leading-7 text-[rgba(247,240,228,0.84)]">
                        {section.callout}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section id="sponsorship-deep-dive" className="section-shell">
          <div className="section-frame">
            <div className="soft-rule" />
            <div className="grid gap-10 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="kicker">{deck.sponsorship.eyebrow}</p>
                <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[0.96] md:text-6xl">
                  {deck.sponsorship.title}
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[rgba(32,24,22,0.78)]">
                  {deck.sponsorship.summary}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {deck.sponsorship.tiers.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setActiveSponsorshipTier(tier.id)}
                      className={clsx(
                        "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300",
                        activeSponsorshipTier === tier.id
                          ? "bg-[var(--ink)] text-[var(--sand)] shadow-lg"
                          : "border border-[rgba(32,24,22,0.12)] bg-white/70 text-[var(--ink)] hover:bg-white"
                      )}
                    >
                      {tier.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                {deck.sponsorship.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={clsx(
                      "transition-all duration-500",
                      activeSponsorshipTier === tier.id
                        ? "opacity-100 translate-y-0"
                        : "hidden opacity-0 translate-y-4"
                    )}
                  >
                    <div className="relative h-56 w-full overflow-hidden rounded-[1.75rem] mb-6">
                      <Image
                        src={tier.imageSrc}
                        alt={tier.name}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 50vw, 92vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,11,9,0.6)] to-transparent" />
                      <div className="absolute bottom-5 left-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[rgba(247,240,228,0.76)]">
                          {tier.tagline}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">{tier.name}</h3>
                      </div>
                    </div>

                    <div className="glass-panel rounded-[1.75rem] p-5">
                      <p className="text-base leading-8 text-[rgba(32,24,22,0.76)]">
                        {tier.description}
                      </p>
                      <div className="mt-5 space-y-2">
                        {tier.highlights.map((h) => (
                          <div
                            key={h}
                            className="flex items-start gap-3 text-sm leading-7 text-[rgba(32,24,22,0.74)]"
                          >
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[rgba(143,93,53,0.7)]" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="section-shell">
          <div className="section-frame">
            <div className="soft-rule" />
            <div className="grid gap-10 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="kicker">{deck.events.eyebrow}</p>
                <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[0.96] md:text-6xl">
                  {deck.events.title}
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[rgba(32,24,22,0.78)]">
                  {deck.events.summary}
                </p>

                <div className="mt-8 space-y-3">
                  {deck.events.capabilityBullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="glass-panel rounded-[1.5rem] px-4 py-4 text-sm leading-7 text-[rgba(32,24,22,0.76)]"
                    >
                      {bullet}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {deck.events.venues.map((venue) => (
                  <div
                    key={venue.name}
                    onClick={() => setActiveVenue(venue.name)}
                    className={clsx(
                      "glass-panel rounded-[1.75rem] p-5 transition-all duration-500 cursor-pointer overflow-hidden",
                      activeVenue === venue.name ? "ring-1 ring-[rgba(143,93,53,0.3)] bg-white/80 scale-[1.02]" : "hover:-translate-y-0.5"
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="kicker">{venue.venueType}</p>
                        <h3 className="mt-3 text-2xl font-semibold">{venue.name}</h3>
                      </div>
                      <div className="rounded-full bg-[rgba(29,56,56,0.08)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--forest)]">
                        {venue.stat}
                      </div>
                    </div>
                    
                    <div className={clsx(
                      "grid transition-all duration-500 ease-in-out",
                      activeVenue === venue.name ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 mt-0"
                    )}>
                      <div className="overflow-hidden">
                        {venue.imageSrc && (
                          <div className="relative h-48 w-full mb-5 overflow-hidden rounded-[1rem]">
                            <Image src={venue.imageSrc} alt={venue.name} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 92vw" />
                          </div>
                        )}
                        <p className="max-w-2xl text-base leading-8 text-[rgba(32,24,22,0.72)]">
                          {venue.description}
                        </p>
                        <Link
                          href={venue.ctaHref}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--forest)]"
                        >
                          {venue.ctaLabel}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="cta" className="section-shell">
          <div className="section-frame">
            <div className="glass-panel overflow-hidden rounded-[2.4rem] px-6 py-8 md:px-8 md:py-10">
              <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
                <div>
                  <p className="kicker">{deck.closing.eyebrow}</p>
                  <h2 className="mt-5 max-w-xl font-display text-4xl leading-[0.96] md:text-6xl">
                    {deck.closing.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-[rgba(32,24,22,0.76)]">
                    {deck.closing.summary}
                  </p>

                  <div className="mt-8 grid gap-3">
                    {deck.closing.processSteps.map((step, index) => (
                      <div
                        key={step}
                        className="glass-panel flex items-start gap-4 rounded-[1.5rem] px-4 py-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgba(29,56,56,0.92)] text-sm font-semibold text-[var(--sand)]">
                          {`0${index + 1}`}
                        </div>
                        <p className="pt-1 text-sm leading-7 text-[rgba(32,24,22,0.76)]">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {deck.actions.map((action) => (
                    <div
                      key={action.title}
                      className="rounded-[1.8rem] border border-[rgba(32,24,22,0.08)] bg-white/72 p-5"
                    >
                      <div className="inline-flex rounded-full bg-[rgba(29,56,56,0.08)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--forest)]">
                        {action.stat}
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold">{action.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[rgba(32,24,22,0.7)]">
                        {action.body}
                      </p>
                      <div className="mt-4 space-y-2">
                        {action.bullets.map((bullet) => (
                          <div
                            key={bullet}
                            className="flex items-start gap-3 text-sm leading-7 text-[rgba(32,24,22,0.74)]"
                          >
                            <span className="mt-2 h-2 w-2 rounded-full bg-[rgba(143,93,53,0.7)]" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                      <Link
                        href={action.ctaHref}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-3 text-sm font-semibold text-[var(--sand)]"
                      >
                        {action.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-3 md:grid-cols-4">
                {deck.closing.proofPoints.map((point) => (
                  <div
                    key={point.label}
                    className="rounded-[1.5rem] border border-[rgba(32,24,22,0.08)] bg-white/68 px-4 py-4"
                  >
                    <p className="text-3xl font-semibold">{point.value}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[rgba(70,87,91,0.9)]">
                      {point.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[rgba(32,24,22,0.64)]">
                      {point.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-[rgba(70,87,91,0.82)]">
                {deck.sources.map((source) => (
                  <Link
                    key={source.href}
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[rgba(32,24,22,0.08)] bg-white/65 px-4 py-2"
                  >
                    {source.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="pointer-events-none fixed bottom-4 right-4 z-40 hidden md:block">
        <div
          className={clsx(
            "pointer-events-auto transition-all duration-300 ease-in-out",
            actionRailExpanded ? "w-[22rem]" : "w-14"
          )}
        >
          {actionRailExpanded ? (
            <div className="glass-panel relative rounded-[1.6rem] p-4">
              <button
                type="button"
                onClick={() => setActionRailExpanded(false)}
                className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-[rgba(32,24,22,0.06)] transition hover:bg-[rgba(32,24,22,0.12)]"
              >
                <X className="h-3 w-3" />
              </button>
              <p className="kicker">Action rail</p>
              <p className="mt-2 pr-6 text-sm leading-7 text-[rgba(32,24,22,0.72)]">
                Keep the commercial next step one click away during every chapter.
              </p>
              <div className="mt-4 grid gap-2">
                {deck.actions.map((action) => (
                  <Link
                    key={action.title}
                    href={action.ctaHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-[1.1rem] border border-[rgba(32,24,22,0.08)] bg-white/70 px-4 py-3 text-sm font-medium transition hover:bg-white"
                  >
                    <span>{action.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--forest)]" />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setActionRailExpanded(true)}
              className="glass-panel flex h-14 w-14 items-center justify-center rounded-full shadow-[0_16px_32px_rgba(32,24,22,0.15)] transition hover:scale-105"
              aria-label="Expand action rail"
            >
              <ArrowUpRight className="h-5 w-5 text-[var(--ink)]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

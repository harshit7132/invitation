"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CoverflowCarousel } from "@/components/CoverflowCarousel";
import { DarshanCard } from "@/components/DarshanCard";
import { GuestCard } from "@/components/GuestCard";
import { MusicToggle } from "@/components/MusicToggle";
import { OpeningCover } from "@/components/OpeningCover";
import { PetalShower } from "@/components/PetalShower";
import { PullToReveal } from "@/components/PullToReveal";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { DevotionalWall } from "@/components/DevotionalWall";
import { ScrollHook } from "@/components/ScrollHook";
import { Sparkles } from "@/components/Sparkles";
import { Tilt } from "@/components/Tilt";
import { DHAMS, GUESTS, PARENTS, SPEAKERS } from "@/data/guests";

const GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" +
  encodeURIComponent("श्री राधा गोपाल रस महोत्सव") +
  "&dates=20261226T040000Z/20270101T153000Z" +
  "&details=" +
  encodeURIComponent(
    "26 दिसम्बर 2026 से 1 जनवरी 2027 तक · कथा व रस वर्षण, नित्य मधुर मनोहर दर्शन एवं भजन संध्या"
  ) +
  "&location=" +
  encodeURIComponent("Gandhi Maidan, Sardarpura, Jodhpur, Rajasthan");

interface FestivityItem {
  dateTime: string;
  title: string;
  venue: string;
  description: string;
  headerGradient: string;
  headerImage: string;
  badgeSymbol: string;
}

const FESTIVITIES: FestivityItem[] = [
  {
    dateTime: "प्रतिदिन प्रातः 9:30 से 11:30 तक",
    title: "तीर्थ धाम वार्ता",
    venue: "गोवत्स प.पू. श्री राधाकृष्ण जी महाराज",
    description:
      "धाम का स्वरूप... धाम का माहात्म्य... धाम के भक्तों की सुमधुर कथा।",
    headerGradient: "from-[#d97706]/80 via-[#a16207]/85 to-[#633608]/95",
    headerImage: "/temples/tirupati.webp",
    badgeSymbol: "🪷",
  },
  {
    dateTime: "प्रतिदिन दोपहर 2 से 5 बजे तक",
    title: "श्री भक्तचरित्र रस वर्षण",
    venue: "श्रद्धेय श्री हित अम्बरीषजी के श्रीमुख से",
    description:
      "जोधपुर की पावन धरा पर प्रथमबार मधुरागमन — अनन्य भक्तों के अलौकिक चरित्रों का रसमय वर्षण।",
    headerGradient: "from-[#ea580c]/80 via-[#9a3412]/85 to-[#58180a]/95",
    headerImage: "/temples/dwarka.webp",
    badgeSymbol: "📿",
  },
  {
    dateTime: "30 दिसंबर | सायं 5 बजे",
    title: "श्री ठाकुर जी की बारात व विवाह मनोरथ",
    venue: "बरसाना रसमंडप (गांधी मैदान)",
    description:
      "श्री रस कुंज से ठाकुर जी पहली बार दूल्हा बनकर अलौकिक गजराज पर सवार हो बारातियों व संतों संग बरसाना रसमंडप पधारेंगे।",
    headerGradient: "from-[#b91c1c]/80 via-[#7a1c24]/85 to-[#4a0d15]/95",
    headerImage: "/temples/vrindavan.webp",
    badgeSymbol: "🐘",
  },
  {
    dateTime: "31 दिसंबर | सायं 7:30 बजे से...",
    title: "मधुर भजन संध्या",
    venue: "पूज्य रसिक संतों के सान्निध्य में",
    description:
      "“वर्ष की भक्तिमय विदाई और नये वर्ष का संकीर्तनमय शुभारम्भ।”",
    headerGradient: "from-[#6d28d9]/80 via-[#5b1450]/85 to-[#36091e]/95",
    headerImage: "/temples/nathdwara.webp",
    badgeSymbol: "🪔",
  },
];

function downloadIcs() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Radha Gopal Ras Mahotsav//HI",
    "BEGIN:VEVENT",
    "UID:rgrm-2026-jodhpur@invitation",
    "DTSTAMP:20261128T000000Z",
    "DTSTART:20261226T040000Z",
    "DTEND:20270101T153000Z",
    "SUMMARY:श्री राधा गोपाल रस महोत्सव",
    "DESCRIPTION:26 दिसम्बर 2026 से 1 जनवरी 2027 · आप सभी सादर आमंत्रित हैं",
    "LOCATION:गांधी मैदान, सरदारपुरा, जोधपुर (राज.)",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "radha-gopal-ras-mahotsav-2026.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function OrnamentDivider() {
  return (
    <div
      className="my-2.5 flex items-center justify-center gap-2 text-[#c9a24a]"
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9a24a]" />
      <span className="text-xs">❖</span>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9a24a]" />
    </div>
  );
}

export default function InvitationPage() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [saintPage, setSaintPage] = useState(0);
  const [darshanCoachStep, setDarshanCoachStep] = useState<0 | 1 | 2>(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [showAllDarshanGrid, setShowAllDarshanGrid] = useState(false);
  const [shareHref, setShareHref] = useState(
    "https://wa.me/?text=" +
      encodeURIComponent(
        "श्री राधा गोपाल रस महोत्सव\n26 दिसम्बर 2026 से 1 जनवरी 2027\nगांधी मैदान, सरदारपुरा, जोधपुर\nआप सभी सादर आमंत्रित हैं"
      )
  );

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    setShareHref(
      "https://wa.me/?text=" +
        encodeURIComponent(
          "श्री राधा गोपाल रस महोत्सव\n26 दिसम्बर 2026 से 1 जनवरी 2027\nगांधी मैदान, सरदारपुरा, जोधपुर\nआप सभी सादर आमंत्रित हैं\n" +
            window.location.href
        )
    );

    const onOpen = () => setHeroRevealed(true);
    window.addEventListener("invitation-opened", onOpen);

    // Fallback: reveal hero if cover is already gone or scrolled past
    const checkTimer = window.setInterval(() => {
      const dialog = document.querySelector('[aria-label="शाही निमंत्रण आवरण"]');
      if (!dialog) {
        setHeroRevealed(true);
        window.clearInterval(checkTimer);
      }
    }, 350);

    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0 && progressBarRef.current) {
        const ratio = Math.max(0, Math.min(1, window.scrollY / total));
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (window.scrollY > 15) {
        setHeroRevealed(true);
      }
    };

    const resetToFirstPage = () => {
      window.scrollTo(0, 0);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }
    };

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setHeroRevealed(false);
        setActiveKey(null);
        resetToFirstPage();
      }
    };

    const handleOutsidePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest(".guest-card")) {
        setActiveKey(null);
      }
    };

    window.addEventListener("pointerdown", handleOutsidePointerDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("beforeunload", resetToFirstPage);
    window.addEventListener("pagehide", resetToFirstPage);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("invitation-opened", onOpen);
      window.removeEventListener("pointerdown", handleOutsidePointerDown);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("beforeunload", resetToFirstPage);
      window.removeEventListener("pagehide", resetToFirstPage);
      window.removeEventListener("pageshow", onPageShow);
      window.clearInterval(checkTimer);
    };
  }, []);

  // One-time guided coachmark on #darshan (first visit only on that device)
  useEffect(() => {
    try {
      if (window.localStorage.getItem("darshan-coachmark-done")) return;
    } catch {
      return;
    }

    const section = document.getElementById("darshan");
    if (!section) return;

    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          setDarshanCoachStep(1);
          obs.disconnect();
        }
      },
      { threshold: 0.55 }
    );
    obs.observe(section);

    const onCardTapped = () => {
      setDarshanCoachStep((prev) => (prev === 1 ? 2 : prev));
    };
    window.addEventListener("darshan-card-tapped", onCardTapped);

    return () => {
      obs.disconnect();
      window.removeEventListener("darshan-card-tapped", onCardTapped);
    };
  }, []);

  const finishDarshanCoachmark = () => {
    setDarshanCoachStep(0);
    try {
      window.localStorage.setItem("darshan-coachmark-done", "1");
    } catch {
      // ignore
    }
  };

  const toggleCard = (key: string) => {
    setActiveKey((prev) => (prev === key ? null : key));
  };

  return (
    <Tilt>
      {/* Single Fixed Parallax Backdrop (1x GPU layer instead of 8x) */}
      <div className="bg-layer" aria-hidden="true" />

      {/* Top Gold Scroll Progress Indicator (GPU scaleX, 0 re-renders) */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-[#c9a24a] via-[#f1d98a] to-[#c9a24a] will-change-transform"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      {/* Ambient Falling Petals + Celebration Burst Layer */}
      <PetalShower />

      {/* 3D Royal Hardcover Book Opening Cover */}
      <OpeningCover />

      {/* Strict 1-Page / 50%-Threshold Scroll Hook */}
      <ScrollHook />

      {/* Audio Control */}
      <MusicToggle />

      <main className="mx-auto w-full max-w-[480px] md:max-w-[740px] lg:max-w-[820px] overflow-x-clip">
        {/* 1. HERO - THIN GOLD ARCH FRAME WITH KEN BURNS & STAGGERED REVEAL */}
        <section id="hero" className="snap-section min-h-[100svh]">
          <div className="garland-layer" aria-hidden="true" />
          <Sparkles />

          <div className="section-body">
            <div
              className={`arch-hero-frame relative w-full max-w-[356px] sm:max-w-[420px] px-5 sm:px-7 py-7 sm:py-9 ${
                heroRevealed ? "hero-reveal-active" : ""
              }`}
            >
            {/* Blurred Slow-Zooming Royal Backdrop inside the Arch */}
            <div
              className="arch-ken-burns pointer-events-none absolute inset-0 z-0 opacity-40"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#2f080e]/75 via-[#4e1018]/70 to-[#220509]/92"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Top Sacred Blooming Flower Medallion */}
              <div
                className="hero-reveal-item flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#f1d98a]/85 bg-[#2a070c]/90 shadow-[0_0_22px_rgba(241,217,138,0.3)]"
                style={{ transitionDelay: "80ms" }}
              >
                <svg
                  viewBox="0 0 64 64"
                  className="h-9 w-9"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M32 11c-4.5 7.5-7 14.5-7 20.5 0 5.5 3.1 9.5 7 9.5s7-4 7-9.5c0-6-2.5-13-7-20.5z"
                    fill="#f1d98a"
                    fillOpacity="0.92"
                  />
                  <path
                    d="M25 34c-8.5-1.5-14-6.5-16-13 6.5 1 12.5 4.5 16 10"
                    fill="#e2b857"
                    fillOpacity="0.85"
                  />
                  <path
                    d="M39 34c8.5-1.5 14-6.5 16-13-6.5 1-12.5 4.5-16 10"
                    fill="#e2b857"
                    fillOpacity="0.85"
                  />
                  <path
                    d="M22 39c-7 2-11 6.5-12 11.5 5.5-.5 10.5-3 14-7"
                    fill="#c99335"
                    fillOpacity="0.8"
                  />
                  <path
                    d="M42 39c7 2 11 6.5 12 11.5-5.5-.5-10.5-3-14-7"
                    fill="#c99335"
                    fillOpacity="0.8"
                  />
                  <circle cx="32" cy="48.5" r="2.6" fill="#f9e8b2" />
                </svg>
              </div>

              <p
                className="hero-reveal-item mt-3 text-xs text-[#f1d98a]/90"
                style={{ transitionDelay: "160ms" }}
              >
                ॥ श्री राधा ॥
              </p>

              <p
                className="hero-reveal-item mt-2 text-xs font-medium text-[#f5ebd4]"
                style={{ transitionDelay: "210ms" }}
              >
                सूर्यनगरी जोधपुर में प्रथम बार अद्भुत तीर्थधाम संगम
              </p>
              <p
                className="hero-reveal-item mt-0.5 text-xs font-semibold text-[#f1d98a]"
                style={{ transitionDelay: "240ms" }}
              >
                प्रतिदिन धाम के दर्शन होंगे।
              </p>
              <p
                className="hero-reveal-item mt-1 text-[11px] text-[#f5ebd4]/85"
                style={{ transitionDelay: "260ms" }}
              >
                पावन संत सान्निध्य में ...
              </p>

              <div
                className="hero-reveal-item"
                style={{ transitionDelay: "290ms" }}
              >
                <OrnamentDivider />
              </div>

              <h1
                className="hero-reveal-item my-1.5 text-[1.95rem] sm:text-[2.35rem] text-[#f1d98a] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]"
                style={{ transitionDelay: "360ms" }}
              >
                श्री राधा गोपाल
                <br />
                रस महोत्सव
              </h1>

              <p
                className="hero-reveal-item mt-2 text-base font-medium text-[#f5ebd4]"
                style={{ transitionDelay: "520ms" }}
              >
                26 दिसम्बर 2026 से 1 जनवरी 2027 तक
              </p>

              <p
                className="hero-reveal-item mt-1.5 text-xs text-[#f5ebd4]/85"
                style={{ transitionDelay: "620ms" }}
              >
                स्थान – गांधी मैदान, सरदारपुरा, जोधपुर (राज.)
              </p>

              <p
                className="hero-reveal-item mt-4 border-t border-[#c9a24a]/35 pt-3 text-lg text-[#f1d98a] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                style={{ transitionDelay: "740ms" }}
              >
                आप सभी सादर आमंत्रित हैं
              </p>
            </div>
          </div>

          <a
            href="#dates"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("dates")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="content-depth mt-1 flex items-center gap-1.5 text-xs text-[#f1d98a]/85 animate-pulse"
          >
            <span>नीचे स्क्रॉल करें · शुभ तिथि खोलें</span>
            <span>↓</span>
          </a>
          </div>
        </section>

        {/* 2. INTERACTIVE PULL-TO-REVEAL DATE SCROLL + BURST + COUNTDOWN */}
        <section id="dates" className="snap-section no-garland">
          <Sparkles />

          <div className="section-body">
            <RevealOnScroll variant="scale" className="w-full">
              <PullToReveal
                googleCalendarUrl={GOOGLE_CALENDAR_URL}
                onDownloadIcs={downloadIcs}
              />
            </RevealOnScroll>
          </div>
        </section>

        {/* 3. MAIN SPEAKERS - KATHA CARD */}
        <section id="speakers" className="snap-section">
          <div className="garland-layer" aria-hidden="true" />
          <Sparkles />

          <div className="section-body">
            <RevealOnScroll className="content-depth">
              <p className="text-xs font-medium text-[#f1d98a]/85">
                ॥ जोधपुर की पावन धरा पर प्रथमबार मधुरागमन ॥
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl text-[#f1d98a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                कथा व रस वर्षण
              </h2>
              <OrnamentDivider />
            </RevealOnScroll>

            <RevealOnScroll
              delay={120}
              className="mx-auto grid w-full max-w-[420px] md:max-w-[500px] grid-cols-2 items-stretch gap-3.5 sm:gap-6"
            >
              {SPEAKERS.map((speaker) => {
                const key = `speaker-${speaker.id}`;
                return (
                  <GuestCard
                    key={key}
                    guest={speaker}
                    size="speaker"
                    isActive={activeKey === key}
                    onToggle={() => toggleCard(key)}
                  />
                );
              })}
            </RevealOnScroll>
          </div>
        </section>

        {/* 3B. DIVINE PARENTS - PITA OF KRISHNA & PITA OF RADHA */}
        <section id="parents" className="snap-section">
          <div className="garland-layer" aria-hidden="true" />
          <Sparkles />

          <div className="section-body">
            {/* Centerpiece Sacred Yugal Sarkar Murti (extracted from PDF Page 1) */}
            <RevealOnScroll delay={80} className="content-depth mx-auto">
              <div className="relative mx-auto w-[168px] sm:w-[208px] overflow-hidden rounded-t-[86px] rounded-b-xl border-2 border-[#f1d98a]/75 bg-[#2a070c]/85 p-1 shadow-[0_12px_32px_rgba(0,0,0,0.65),0_0_24px_rgba(241,217,138,0.2)]">
                <div className="relative aspect-[975/1045] w-full overflow-hidden rounded-t-[78px] rounded-b-lg">
                  <Image
                    src="/guests/radha-gopal-murti.webp"
                    alt="श्री राधा गोपाल प्रभु"
                    fill
                    sizes="210px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="py-0.5 text-center text-[10.5px] font-medium text-[#f1d98a]">
                  श्री राधा गोपाल प्रभु
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll
              delay={140}
              className="mx-auto -mt-8 sm:-mt-10 grid w-full max-w-[400px] md:max-w-[480px] grid-cols-2 items-stretch gap-3 sm:gap-5"
            >
              {PARENTS.map((person) => {
                const key = `parent-${person.id}`;
                return (
                  <GuestCard
                    key={key}
                    guest={person}
                    size="speaker"
                    isActive={activeKey === key}
                    onToggle={() => toggleCard(key)}
                  />
                );
              })}
            </RevealOnScroll>
          </div>
        </section>

        {/* 4. SAINTS PAVILION - GUEST GALLERY */}
        <section id="saints" className="snap-section no-garland">
          <Sparkles />

          <div className="section-body">
            <RevealOnScroll className="content-depth">
              <p className="text-xs font-medium text-[#f1d98a]/85">
                ॥ मंगलमय आशीर्वचन ॥
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl text-[#f1d98a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                पावन सान्निध्य
              </h2>
              <p className="mx-auto mt-1 max-w-[90vw] sm:max-w-lg px-2 text-xs sm:text-sm leading-relaxed text-[#f5ebd4]/90">
                प्रतिदिन तीर्थ धाम से पधारने वाले संतों, आचार्यों का पूजन सत्कार व मंगलमय आशीर्वचन
              </p>
              <p className="mt-1.5 inline-block rounded-full border border-[#f1d98a]/40 bg-[#2a070c]/75 px-3 py-1 text-[10.5px] text-[#f1d98a]/95">
                ✦ संत चित्र पर स्पर्श करें — नाम देखें · पुनः या अन्य पर स्पर्श से हट जाएगा ✦
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={100} className="w-full">
              {(() => {
                const pageSize = 4;
                const totalPages = Math.ceil(GUESTS.length / pageSize);
                return (
                  <>
                    {Array.from({ length: totalPages }).map((_, pIdx) => {
                      const pageGuests = GUESTS.slice(
                        pIdx * pageSize,
                        pIdx * pageSize + pageSize
                      );
                      return (
                        <div
                          key={pIdx}
                          className={
                            saintPage === pIdx
                              ? "mx-auto grid w-full max-w-[260px] min-[375px]:max-w-[290px] sm:max-w-[350px] grid-cols-2 items-stretch gap-x-3 gap-y-2 sm:gap-x-6 sm:gap-y-3.5"
                              : "sr-only pointer-events-none"
                          }
                          aria-hidden={saintPage !== pIdx}
                        >
                          {pageGuests.map((guest, idx) => {
                            const key = `guest-${guest.id}`;
                            const isLastOdd =
                              pageGuests.length % 2 === 1 &&
                              idx === pageGuests.length - 1;
                            return (
                              <div
                                key={key}
                                className={
                                  isLastOdd
                                    ? "col-span-2 mx-auto w-1/2"
                                    : "w-full"
                                }
                              >
                                <GuestCard
                                  guest={guest}
                                  size="saint"
                                  isActive={activeKey === key}
                                  onToggle={() => toggleCard(key)}
                                />
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}

                    <div className="mt-4 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        aria-label="पिछले संत"
                        onClick={() => {
                          setActiveKey(null);
                          setSaintPage((p) =>
                            p === 0 ? totalPages - 1 : p - 1
                          );
                        }}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/50 bg-[#2a070c]/85 text-xs text-[#f1d98a] transition hover:bg-[#c9a24a]/20"
                      >
                        ‹
                      </button>
                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: totalPages }).map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            aria-label={`पृष्ठ ${idx + 1}`}
                            onClick={() => {
                              setActiveKey(null);
                              setSaintPage(idx);
                            }}
                            className={`h-1.5 cursor-pointer rounded-full transition-all ${
                              saintPage === idx
                                ? "w-6 bg-[#f1d98a]"
                                : "w-1.5 bg-[#f1d98a]/35"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        aria-label="अगले संत"
                        onClick={() => {
                          setActiveKey(null);
                          setSaintPage((p) => (p + 1) % totalPages);
                        }}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/50 bg-[#2a070c]/85 text-xs text-[#f1d98a] transition hover:bg-[#c9a24a]/20"
                      >
                        ›
                      </button>
                    </div>
                  </>
                );
              })()}
            </RevealOnScroll>
          </div>
        </section>

        {/* 5. DAILY DARSHAN SUITE - 3D COVERFLOW CAROUSEL + ARCH FLIP CARDS */}
        <section id="darshan" className="snap-section">
          <div className="garland-layer" aria-hidden="true" />
          <Sparkles />

          <div className="section-body">
            <RevealOnScroll className="content-depth">
              <p className="text-xs font-medium text-[#f1d98a]/85">
                ॥ नित्य दर्शन पत्रिका ॥
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl text-[#f1d98a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                नित्य मधुर मनोहर दर्शन
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#f5ebd4]/90">
                प्रतिदिन शाम 5:15 बजे से · स्वाइप करें या छूकर पलटें
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={120} className="w-full">
              {showAllDarshanGrid ? (
                <div className="mx-auto grid w-full max-w-[460px] md:max-w-[680px] grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                  {DHAMS.map((item) => (
                    <DarshanCard key={item.date} item={item} compact />
                  ))}
                </div>
              ) : (
                <CoverflowCarousel
                  items={DHAMS}
                  heightClass="h-[285px]"
                  hintText="दर्शन स्वाइप करें · भाव पढ़ने को छूकर पलटें"
                  coachStep={darshanCoachStep}
                  onCoachNext={finishDarshanCoachmark}
                  renderCard={(item, _idx, isActive) => (
                    <div className={isActive ? "" : "pointer-events-none"}>
                      <DarshanCard item={item} />
                    </div>
                  )}
                />
              )}

              <button
                type="button"
                onClick={() => setShowAllDarshanGrid((prev) => !prev)}
                className="mt-3 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/55 bg-[#2a070c]/85 px-4 py-1 text-[11px] text-[#f1d98a] transition hover:bg-[#c9a24a]/20"
              >
                {showAllDarshanGrid ? "३डी स्वाइप कार्ड देखें" : "सभी ६ दर्शन एक साथ देखें"}
              </button>
            </RevealOnScroll>
          </div>
        </section>

        {/* 6. SPECIAL EVENTS - 3D COVERFLOW FESTIVITIES SUITE */}
        <section id="events" className="snap-section">
          <div className="garland-layer" aria-hidden="true" />
          <Sparkles />

          <div className="section-body">
            <RevealOnScroll className="content-depth flex w-full flex-col gap-5">
              <div className="text-center">
                <p className="text-xs font-medium text-[#f1d98a]/85">
                  ॥ विशेष मनोरथ उत्सव ॥
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl text-[#f1d98a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  मुख्य उत्सव कार्यक्रम
                </h2>
              </div>

            <CoverflowCarousel
              items={FESTIVITIES}
              heightClass="h-[305px]"
              hintText="सभी कार्यक्रम देखने के लिए स्वाइप करें"
              renderCard={(event) => (
                <div className="overflow-hidden rounded-2xl border border-[#c9a24a] bg-[#faf2df] text-[#3a1216] shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
                  {/* Top Temple-Art Backdrop Banner + Circular Crest */}
                  <div className="relative flex h-28 items-end justify-center overflow-visible">
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={event.headerImage}
                        alt=""
                        fill
                        sizes="265px"
                        className="object-cover object-center"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${event.headerGradient}`}
                      />
                    </div>
                    <div className="relative z-10 -mb-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#f1d98a] bg-[#faf2df] text-xl shadow-md">
                      <span aria-hidden="true">{event.badgeSymbol}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-4 pt-8 pb-4 text-center">
                    <p className="text-[10.5px] font-semibold text-[#7a1c24]/85">
                      {event.dateTime}
                    </p>
                    <h3 className="font-display mt-1 text-lg leading-snug text-[#4d0f16]">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium text-[#7a1c24]/75">
                      {event.venue}
                    </p>
                    <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-[#3a1216]/85">
                      {event.description}
                    </p>
                  </div>
                </div>
              )}
            />
            </RevealOnScroll>
          </div>
        </section>

        {/* 7. BHAV OFFERING CARD */}
        <section id="rsvp" className="snap-section">
          <div className="garland-layer" aria-hidden="true" />
          <Sparkles />
          <div className="section-body">
            <RevealOnScroll variant="scale" className="w-full">
              <DevotionalWall />
            </RevealOnScroll>
          </div>
        </section>

        {/* 8. VENUE & GRATITUDE CARD */}
        <section id="venue" className="snap-section">
          <div className="garland-layer" aria-hidden="true" />
          <Sparkles />

          <div className="section-body">
            <RevealOnScroll className="w-full">
            <div className="stationery-card text-center">
              <div className="stationery-sheen" />
              <p className="text-xs font-medium text-[#f1d98a]/85">
                ॥ स्थान व मार्ग दर्शन ॥
              </p>
              <h2 className="mt-1 text-2xl text-[#f1d98a]">सपरिवार पधारें</h2>
              <OrnamentDivider />
              <p className="my-2.5 text-base leading-relaxed text-[#f5ebd4]">
                गांधी मैदान, सरदारपुरा, जोधपुर (राज.)
                <br />
                <span className="text-xs text-[#f1d98a]/90">
                  26 दिसम्बर 2026 से 1 जनवरी 2027
                </span>
              </p>

              {/* Primary Action Buttons */}
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <a
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#f1d98a] via-[#e2c168] to-[#c9a24a] px-5 py-2.5 text-sm font-medium text-[#4d0f16] shadow-lg transition active:scale-95"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.google.com/maps/dir/?api=1&destination=Gandhi+Maidan+Sardarpura+Jodhpur+Rajasthan&travelmode=driving"
                >
                  मार्ग देखें (Google Maps)
                </a>
                <a
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-medium text-[#052e16] shadow-lg transition active:scale-95"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={shareHref}
                >
                  WhatsApp पर भेजें
                </a>
              </div>

              {/* Secondary Calendar Buttons */}
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <a
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/70 bg-[#26050a]/80 px-4 py-1.5 text-xs text-[#f1d98a] transition hover:bg-[#c9a24a]/20"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={GOOGLE_CALENDAR_URL}
                >
                  Google Calendar में जोड़ें
                </a>
                <button
                  type="button"
                  onClick={downloadIcs}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#c9a24a]/70 bg-[#26050a]/80 px-4 py-1.5 text-xs text-[#f1d98a] transition hover:bg-[#c9a24a]/20"
                >
                  कैलेंडर (.ics) डाउनलोड करें
                </button>
              </div>

              {/* Closing Gratitude Note */}
              <div className="mt-5 border-t border-[#c9a24a]/30 pt-3 text-[11px] text-[#f5ebd4]/80">
                <p>॥ आप सभी का हार्दिक स्वागत एवं अभिनंदन है ॥</p>
                <p className="mt-2 font-medium text-[#f1d98a]/95">
                  भक्ति व प्रेम सहित निर्मित: हैणसा एवं हर्षित व्यास
                </p>
              </div>
            </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>
    </Tilt>
  );
}

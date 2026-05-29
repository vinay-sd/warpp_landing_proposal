import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";
import TextPressure from "@/components/reactbits/TextPressure";

gsap.registerPlugin(ScrollTrigger);

/**
 * DESIGN: Apple-style immersive split-screen feature reveal.
 *
 * Each feature gets its own full-viewport "scene":
 *  - LEFT: large contextual stock image (Unsplash), fades/scales on scroll
 *  - RIGHT: feature label + headline + body + a micro "proof" stat
 *
 * On mobile: stacked image-top / text-bottom cards.
 *
 * ReactBits used:
 *  - TextPressure  (existing) — section opener headline
 *  - ScrollReveal is NOT used here intentionally; GSAP scrubbed parallax
 *    replaces it for the image panels (lighter, no layout shift).
 *
 * Stock image sources (Unsplash, free to use):
 *  Replace `UNSPLASH_*` IDs with your own if desired — keep 4:3 landscape crops.
 */

const features = [
  {
    num: "01",
    tag: "IGBT Architecture",
    headline: "Stable power.\nEvery weld.",
    body: "Full-bridge IGBT topology eliminates output ripple. Your arc stays where you set it — regardless of mains fluctuations or cable length.",
    proof: { value: "±0.5 A", label: "Output stability" },
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1400&q=85&fit=crop",
    imgAlt: "Welder working with bright arc in a dark industrial workshop",
  },
  {
    num: "02",
    tag: "Arc Striking",
    headline: "First strike.\nEvery time.",
    body: "Hot-start circuitry delivers a controlled ignition boost, then settles instantly. No stick, no spatter — just a clean, confident start.",
    proof: { value: "< 0.3 s", label: "Strike-to-weld time" },
    img: "https://images.unsplash.com/photo-1617042375876-a13e36732a04?w=1400&q=85&fit=crop",
    imgAlt: "Close-up of welding arc with bright orange sparks",
  },
  {
    num: "03",
    tag: "Arc Force Control",
    headline: "Adapt to any\nelectrode.",
    body: "Dial in dynamic response from soft to firm. One machine handles basic stick, cellulosic, and low-hydrogen rods without compromise.",
    proof: { value: "10 – 100 %", label: "Force adjustment range" },
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85&fit=crop",
    imgAlt: "Industrial control panel with precision dials and gauges",
  },
  {
    num: "04",
    tag: "Remote Ready",
    headline: "Control from\nwhere you weld.",
    body: "Standard remote socket lets you adjust current at the torch — no more trips back to the machine. Works with both wired and digital remote controllers.",
    proof: { value: "50 m", label: "Max remote cable run" },
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&q=85&fit=crop",
    imgAlt: "Person working with industrial equipment in a large facility",
  },
];

/* ─── Utility ─────────────────────────────────────────── */
const nl2br = (str) =>
  str.split("\n").map((line, i) => (
    <span key={i}>
      {line}
      {i < str.split("\n").length - 1 && <br />}
    </span>
  ));

export default function FeatureScroll() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Header reveal ── */
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

      /* ── Per-scene animations ── */
      document.querySelectorAll(".fs-scene").forEach((scene) => {
        const img = scene.querySelector(".fs-img");
        const copy = scene.querySelector(".fs-copy");
        const num = scene.querySelector(".fs-num");
        const proof = scene.querySelector(".fs-proof");

        /* Image parallax + reveal */
        gsap.fromTo(
          img,
          { scale: 1.08, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: scene,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        /* Subtle parallax drift while scrolling */
        gsap.to(img, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: scene,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.4,
          },
        });

        /* Copy stagger */
        gsap.fromTo(
          [num, copy, proof].filter(Boolean),
          { opacity: 1, x: 28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: scene,
              start: "top 78%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      data-testid={LANDING.featureSection}
      className="relative bg-white"
    >
      {/* ── Opening Header ── */}
      <div
        ref={headerRef}
        className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 pt-24 pb-16 opacity-0"
      >
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#0089C5] font-semibold mb-5">
          Features
        </p>
        <div
          style={{
            position: "relative",
            height: "clamp(60px, 7vw, 110px)",
            width: "100%",
            maxWidth: 760,
          }}
        >
          <TextPressure
            text="EVERY DETAIL."
            flex={true}
            alpha={false}
            stroke={false}
            width={true}
            weight={true}
            italic={true}
            textColor="#1D1D1F"
            minFontSize={48}
          />
        </div>
        <p className="text-[#86868B] text-base mt-4 max-w-sm leading-relaxed">
          Purposeful engineering in every component — built for welders who
          demand precision under pressure.
        </p>
      </div>

      {/* ── Feature Scenes ── */}
      {features.map((f, i) => {
        const isEven = i % 2 === 0;
        return (
          <div
            key={i}
            className="fs-scene"
            data-testid={`feature-card-${i}`}
          >
            {/* Divider line */}
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20">
              <div className="h-px bg-black/[0.06]" />
            </div>

            <div
              className={`
                max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20
                grid grid-cols-1 lg:grid-cols-2
                gap-0 py-6 lg:py-0
                ${isEven ? "" : ""}
              `}
            >
              {/* Image column — reverses on even to alternate sides */}
              <div
                className={`
                  relative overflow-hidden rounded-2xl lg:rounded-3xl
                  aspect-[4/3] lg:aspect-auto lg:min-h-[480px]
                  ${isEven ? "lg:order-1" : "lg:order-2"}
                  my-6 lg:my-10
                `}
              >
                <img
                  src={f.img}
                  alt={f.imgAlt}
                  className="fs-img absolute inset-0 w-full h-full object-cover will-change-transform"
                  loading="lazy"
                  draggable={false}
                />
                {/* Subtle scrim for text legibility */}
                <div
                  className={`
                    absolute inset-0 pointer-events-none
                    ${
                      isEven
                        ? "bg-gradient-to-r from-transparent to-black/[0.08]"
                        : "bg-gradient-to-l from-transparent to-black/[0.08]"
                    }
                  `}
                />
                {/* Feature number badge */}
                <div className="absolute top-5 left-5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-[11px] font-bold tracking-wide text-[#1D1D1F]">
                    {f.num}
                  </span>
                </div>
              </div>

              {/* Copy column */}
              <div
                className={`
                  flex flex-col justify-center
                  ${isEven ? "lg:order-2 lg:pl-14 xl:pl-20" : "lg:order-1 lg:pr-14 xl:pr-20"}
                  pb-10 lg:pb-0
                `}
              >
                {/* Feature number — desktop */}
                <span
                  className="fs-num hidden lg:block text-[11px] tracking-[0.2em] uppercase text-[#0089C5] font-semibold mb-4"
                >
                  {f.num} — {f.tag}
                </span>

                {/* Feature tag — mobile */}
                <span className="fs-num lg:hidden text-[11px] tracking-[0.2em] uppercase text-[#0089C5] font-semibold mb-3 opacity-0">
                  {f.tag}
                </span>

                <h2
                  className="fs-copy font-heading font-bold text-[2rem] sm:text-[2.4rem] leading-[1.1] tracking-[-0.03em] text-[#1D1D1F] mb-5"
                >
                  {nl2br(f.headline)}
                </h2>

                <p className="fs-copy text-[#4A4A4F] text-[15px] leading-[1.7] max-w-[400px] mb-8">
                  {f.body}
                </p>

                {/* Proof stat */}
                <div className="fs-proof opacity-0 inline-flex items-baseline gap-3 border-l-2 border-[#0089C5] pl-4">
                  <span className="font-heading font-bold text-2xl text-[#0089C5] tracking-tight">
                    {f.proof.value}
                  </span>
                  <span className="text-[12px] uppercase tracking-[0.12em] text-[#86868B]">
                    {f.proof.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Bottom padding */}
      <div className="h-16 lg:h-24" />
    </section>
  );
}
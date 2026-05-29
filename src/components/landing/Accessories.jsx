import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";

gsap.registerPlugin(ScrollTrigger);

/**
 * DESIGN: "Magazine editorial" Accessories section.
 *
 * Structure:
 *  1. Full-bleed cinematic image banner (workshop/tool scene) with
 *     overlaid headline — emotional hook for welders who care about their kit.
 *  2. Three accessory cards below, each with its own contextual stock photo,
 *     name, tag pill, description, and a subtle "Learn more →" nudge.
 *
 * ReactBits / custom effects used:
 *  - NO external ReactBits needed. GSAP ScrollTrigger handles the
 *    stagger, parallax banner, and card reveals — keeping this lightweight.
 *  - A custom CSS "shimmer line" decoration on the section headline (pure CSS,
 *    no JS weight) adds distinctiveness aligned with the page's brand.
 *
 * Stock images (Unsplash, free):
 *  Banner → dramatic industrial workshop scene
 *  Card 1 → wired remote / hand-control close-up
 *  Card 2 → digital display / instrument panel
 *  Card 3 → wheeled industrial cart / mobility
 *
 *  Replace URLs freely — keep 3:2 or 4:3 aspect crops for card images.
 */

const accessories = [
  {
    name: "Wired Remote Controller",
    tag: "Optional",
    tagColor: "#0089C5",
    tagBg: "rgba(0,137,197,0.08)",
    desc: "Stay at the torch. Dial current up or down without leaving your position — because momentum on a job matters.",
    cta: "Add to quote",
    img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=85&fit=crop",
    imgAlt: "Industrial hand controller with cable",
  },
  {
    name: "Remote with Digital Display",
    tag: "Optional",
    tagColor: "#0089C5",
    tagBg: "rgba(0,137,197,0.08)",
    desc: "Real-time amperage readout at eye level. No guessing, no back-and-forth. Your output is always visible, always accurate.",
    cta: "Add to quote",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=85&fit=crop",
    imgAlt: "Digital instrument display panel close-up",
  },
  {
    name: "Power Source with Wheels",
    tag: "Add-on",
    tagColor: "#6B5CFF",
    tagBg: "rgba(107,92,255,0.08)",
    desc: "Move the machine the way a professional should — effortlessly. Integrated wheel kit turns a static power source into a mobile workstation.",
    cta: "Add to quote",
    img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&q=85&fit=crop",
    imgAlt: "Industrial equipment being moved in a workshop",
  },
];

/* ── Arrow SVG ─────────────────────────────────────────── */
const Arrow = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M3 11L11 3M11 3H5M11 3V9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Accessories() {
  const sectionRef = useRef(null);
  const bannerRef = useRef(null);
  const bannerImgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Banner parallax ── */
      gsap.to(bannerImgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: bannerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.6,
        },
      });

      /* ── Banner text reveal ── */
      gsap.fromTo(
        ".acc-banner-text",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bannerRef.current,
            start: "top 72%",
            toggleActions: "play none none none",
          },
        }
      );

      /* ── Cards stagger ── */
      gsap.fromTo(
        ".acc-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".acc-cards-grid",
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-testid={LANDING.accessoriesSection}
      className="bg-white"
    >
      {/* ════════════════════════════════════════════
          BANNER — emotional / cinematic hook
      ════════════════════════════════════════════ */}
      <div
        ref={bannerRef}
        className="relative overflow-hidden"
        style={{ height: "clamp(380px, 52vw, 640px)" }}
      >
        {/* Stock photo */}
        <img
          ref={bannerImgRef}
          src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=2000&q=85&fit=crop"
          alt="Professional welder assembling equipment in industrial workshop"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{ top: "-10%" }}
          loading="lazy"
          draggable={false}
        />

        {/* Gradient overlay — dark bottom for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

        {/* Overlay text */}
        <div className="absolute bottom-0 left-0 right-0 max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 pb-12 lg:pb-16">
          <p className="acc-banner-text text-[11px] tracking-[0.2em] uppercase text-[#4EC3FF] font-semibold mb-3 opacity-0">
            Ecosystem
          </p>
          <h2 className="acc-banner-text font-heading font-bold text-white text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.08] tracking-[-0.03em] max-w-2xl opacity-0">
            The machine is just<br />
            the beginning.
          </h2>
          <p className="acc-banner-text text-white/60 text-[15px] mt-4 max-w-md leading-relaxed opacity-0">
            Purpose-built accessories that extend how, where, and how precisely
            you weld — without adding complexity.
          </p>
        </div>
      </div>

      {/* ════════════════════════════════════════════
          ACCESSORY CARDS
      ════════════════════════════════════════════ */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 py-16 lg:py-20">
        <div className="acc-cards-grid grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {accessories.map((a, i) => (
            <div
              key={i}
              className="acc-card group flex flex-col rounded-2xl overflow-hidden border border-black/[0.05] bg-[#FAFAFA] opacity-0"
              style={{
                boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)",
              }}
              data-testid={`accessory-card-${i}`}
            >
              {/* Card image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={a.img}
                  alt={a.imgAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                  loading="lazy"
                  draggable={false}
                />
                {/* Tag pill overlaid on image */}
                <span
                  className="absolute top-4 right-4 text-[10px] tracking-[0.14em] uppercase font-semibold px-3 py-1 rounded-full backdrop-blur-sm"
                  style={{
                    color: a.tagColor,
                    background: "rgba(255,255,255,0.88)",
                    border: `1px solid ${a.tagColor}22`,
                  }}
                >
                  {a.tag}
                </span>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-6">
                <h3 className="font-heading font-bold text-[16px] text-[#1D1D1F] mb-2 leading-snug">
                  {a.name}
                </h3>
                <p className="text-[#6E6E73] text-[13.5px] leading-[1.65] flex-1">
                  {a.desc}
                </p>

                {/* CTA — subtle text link */}
                <div className="mt-5 pt-5 border-t border-black/[0.06]">
                  <button
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0089C5] hover:text-[#006FA3] transition-colors group/cta"
                    aria-label={`${a.cta} — ${a.name}`}
                  >
                    <span>{a.cta}</span>
                    <span className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5">
                      <Arrow />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom trust nudge ── */}
        <div className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 border-t border-black/[0.06] pt-8">
          <p className="text-[#86868B] text-[13px] max-w-md leading-relaxed">
            All accessories are designed and tested for direct compatibility
            with WARPP IGBT inverters. No adapters. No workarounds.
          </p>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 text-[13px] font-semibold text-[#1D1D1F] hover:text-[#0089C5] transition-colors"
          >
            Talk to our team
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
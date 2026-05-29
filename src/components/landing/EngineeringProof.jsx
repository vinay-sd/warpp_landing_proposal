import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";
import ScrollReveal from "@/components/reactbits/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const ENG = "https://static.prod-images.emergentagent.com/jobs/cd3d5d13-ba7e-4f34-8bcc-5c22f347cb5d/images/020edf34f9cebb18fb0b6b0621d7703af3a79cb7aead99e17ae1cc018b433e65.png";

const tiles = [
  { v: "18.4 KVA", l: "Input Power" },
  { v: "20–400 A", l: "Current Range" },
  { v: "60%", l: "Duty Cycle" },
  { v: "89%", l: "Efficiency" },
  { v: "0.95", l: "Power Factor" },
  { v: "75–85 V", l: "OCV" },
];

export default function EngineeringProof() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".eng-head", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6,
        scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
      });
      gsap.fromTo(".eng-img", { opacity: 0, y: 40, scale: 0.96 }, {
        opacity: 1, y: 0, scale: 1,
        scrollTrigger: { trigger: ".eng-img", start: "top 90%", end: "top 40%", scrub: 1 },
      });
      gsap.fromTo(".eng-tile", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.4, stagger: 0.06,
        scrollTrigger: { trigger: ".eng-grid", start: "top 88%", toggleActions: "play none none none" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="specs" data-testid={LANDING.engineeringSection} className="section-dark relative py-28 md:py-40 bg-[#1D1D1F] text-[#F5F5F7] overflow-hidden">
      <div className="light-sweep absolute inset-0 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="eng-head text-center mb-14 opacity-0">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-3">Engineering Proof</p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] text-white mb-5">
            Engineered for dependable performance.
          </h2>
          {/* ScrollReveal for the description */}
          <div className="max-w-lg mx-auto text-[#86868B] text-base leading-relaxed">
            <ScrollReveal
              baseOpacity={0.05}
              enableBlur={true}
              baseRotation={1.5}
              blurStrength={4}
              textClassName="text-[#86868B] text-base leading-relaxed"
              wordAnimationEnd="bottom center"
            >
              Output stability, efficient power handling, and a compact footprint — precision crafted for every demanding weld scenario.
            </ScrollReveal>
          </div>
        </div>

        <div className="eng-img relative rounded-2xl overflow-hidden mb-14 opacity-0" style={{ willChange: "transform, opacity" }}>
          <img src={ENG} alt="Engineering Detail" className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1F] via-transparent to-transparent opacity-50" />
        </div>

        <div className="eng-grid grid grid-cols-3 md:grid-cols-6 gap-3">
          {tiles.map((t, i) => (
            <div key={i} className="eng-tile text-center p-4 rounded-xl bg-white/[0.04] border border-white/[0.05] opacity-0" data-testid={`eng-tile-${i}`}>
              <p className="stat-number text-xl md:text-2xl text-white">{t.v}</p>
              <p className="text-[10px] text-[#86868B] mt-1 uppercase tracking-wider">{t.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
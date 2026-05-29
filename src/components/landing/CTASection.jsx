import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";
import { ArrowRight, FileDown } from "lucide-react";
import ScrollReveal from "@/components/reactbits/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const PRODUCT = "/Hero.png";

export default function CTASection() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".cta-txt", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7,
        scrollTrigger: { trigger: ref.current, start: "top 80%", toggleActions: "play none none none" },
      });
      gsap.fromTo(".cta-img", { opacity: 0, y: 30, scale: 0.94 }, {
        opacity: 1, y: 0, scale: 1,
        scrollTrigger: { trigger: ref.current, start: "top 75%", end: "top 30%", scrub: 1 },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} data-testid={LANDING.ctaSection} className="section-dark relative py-28 md:py-40 bg-[#111113] text-white overflow-hidden">
      <div className="light-sweep absolute inset-0 pointer-events-none" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="cta-txt opacity-0" style={{ willChange: "transform, opacity" }}>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-3">Ready to Build?</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] text-white leading-tight mb-4">
              Get the full catalogue and technical details.
            </h2>
            {/* ScrollReveal for body copy */}
            <div className="mb-8">
              {/* <ScrollReveal
                baseOpacity={0.06}
                enableBlur={true}
                baseRotation={1}
                blurStrength={3}
                textClassName="text-[#86868B] text-base leading-relaxed"
                wordAnimationEnd="bottom center"
              > */}
                Download the brochure or request a direct quote. Our engineering team is standing by to help you find the right solution for your application.
              {/* </ScrollReveal> */}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button data-testid={LANDING.ctaCatalogueBtn} className="btn-primary"><FileDown className="w-4 h-4" /> Download Catalogue</button>
              <button data-testid={LANDING.ctaQuoteBtn} className="btn-ghost">Get a Quote <ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="cta-img hidden lg:flex justify-center opacity-0" style={{ willChange: "transform, opacity" }}>
            <div className="relative">
              <div className="ambient-glow" style={{ width: 350, height: 350, top: "50%", left: "50%", transform: "translate(-50%,-50%)", position: "absolute", background: "radial-gradient(circle, rgba(0,137,197,0.12) 0%, transparent 70%)" }} />
              <img src={PRODUCT} alt="INARC 400 IS" className="relative z-10 w-full max-w-xs h-auto object-contain drop-shadow-[0_20px_60px_rgba(0,137,197,0.15)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";
import CircularText from "@/components/reactbits/CircularText";

gsap.registerPlugin(ScrollTrigger);

const PRODUCT = "/Hero.png";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const productRef = useRef(null);
  const glowRef = useRef(null);

  // const handleMouse = useCallback((e) => {
  //   if (!productRef.current || window.innerWidth < 768) return;
  //   const cx = window.innerWidth / 2;
  //   const cy = window.innerHeight / 2;
  //   const dx = (e.clientX - cx) / cx;
  //   const dy = (e.clientY - cy) / cy;
  //   gsap.to(productRef.current, { x: dx * 12, y: dy * 8, rotateY: dx * 1.5, rotateX: -dy * 1.5, duration: 0.8, ease: "power2.out" });
  //   gsap.to(glowRef.current, { x: dx * 25, y: dy * 15, duration: 1, ease: "power2.out" });
  // }, []);

  // useEffect(() => {
  //   window.addEventListener("mousemove", handleMouse, { passive: true });
  //   return () => window.removeEventListener("mousemove", handleMouse);
  // }, [handleMouse]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(".hero-overline", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.1 })
        .fromTo(".hero-title", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9 }, "-=0.3")
        .fromTo(".hero-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo(".hero-cta", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, "-=0.3")
        .fromTo(".hero-badge", { opacity: 0, scale: 0.7, rotate: -30 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.8, ease: "back.out(1.8)" }, "-=0.6")
        .fromTo(productRef.current, { opacity: 0, y: 120 }, { opacity: 0.2, y: 0, duration: 1.4, ease: "power3.out" }, "-=0.8")
        .fromTo(glowRef.current, { opacity: 0 }, { opacity: 0.4, duration: 1 }, "-=0.8");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      scrollTl
        .to(".hero-text-wrap", { y: -120, opacity: 0, duration: 0.4, ease: "power2.in" })
        .to(".hero-badge", { opacity: 0, scale: 0.8, duration: 0.3 }, "<")
        .to(productRef.current, { y: 0, opacity: 1, scale: 1.08, duration: 0.6, ease: "power3.out" }, "<0.1")
        .to(glowRef.current, { opacity: 1, scale: 1.3, duration: 0.5 }, "<")
        .to({}, { duration: 0.2 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-testid={LANDING.heroSection}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* Ambient glow */}
      <div ref={glowRef} className="ambient-glow opacity-0" style={{ width: 800, height: 800, position: "absolute", top: "55%", left: "50%", transform: "translate(-50%,-50%)" }} />

      {/* Text */}
      <div className="hero-text-wrap relative z-20 text-center w-full px-6" style={{ willChange: "transform, opacity" }}>
        <p className="hero-overline text-[12px] tracking-[0.15em] uppercase text-[#0089C5] font-semibold mb-5 opacity-0">
          IGBT Inverter Technology
        </p>
        <h1
          data-testid={LANDING.heroTitle}
          className="hero-title font-heading font-black text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] xl:text-[7rem] tracking-[-0.045em] leading-[0.88] text-[#1D1D1F] mb-5 opacity-0"
        >
          INARC 400 IS
        </h1>
        <p className="hero-sub text-[#86868B] text-lg md:text-xl lg:text-2xl font-light leading-relaxed max-w-lg mx-auto mb-9 opacity-0">
          Precision current. Stable arc.<br />Engineered for the work that demands more.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button data-testid={LANDING.heroQuoteBtn} className="hero-cta btn-primary opacity-0">Get a Quote</button>
          <button data-testid={LANDING.heroCatalogueBtn} className="hero-cta btn-ghost opacity-0">Download Catalogue</button>
        </div>
      </div>

      {/* CircularText badge */}
      <div
        className="hero-badge absolute opacity-0 z-30"
        style={{ bottom: "18%", right: "clamp(24px, 8vw, 140px)" }}
      >
        <CircularText
          text="WARPP ENGINEERS • INARC 400 IS •"
          onHover="speedUp"
          spinDuration={18}
          className="text-[#0089C5]"
        />
        {/* Center dot */}
        <div
          style={{
            position: "absolute", top: "50%", left: 0,
            right: 0,
            margin: "0 auto",
            transform: "translate(-50%,-50%)",
            width: 8, height: 8, borderRadius: "50%",
            background: "#0089C5",
          }}
        />
      </div>

      {/* Product */}
      <div
        className="absolute left-1/2 bottom-[-4vh] -translate-x-1/2 z-10"
      >
        <div
          ref={productRef}
          style={{
            height: "90vh",
            width: "auto",
            willChange: "transform",
            transformStyle: "preserve-3d",
          }}
        >
          <img
            src={PRODUCT}
            alt="INARC 400 IS"
            className="h-full w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
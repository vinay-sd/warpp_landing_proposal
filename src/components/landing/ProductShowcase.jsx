import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRODUCT = "https://static.prod-images.emergentagent.com/jobs/cd3d5d13-ba7e-4f34-8bcc-5c22f347cb5d/images/3c1ff05e02f113e495cbebc9471abc2d048fdcfed6c8130cb6cb7f02accc760a.png";
const DETAIL = "https://static.prod-images.emergentagent.com/jobs/cd3d5d13-ba7e-4f34-8bcc-5c22f347cb5d/images/020edf34f9cebb18fb0b6b0621d7703af3a79cb7aead99e17ae1cc018b433e65.png";

const slides = [
  { overline: "Inside the Machine", title: "IGBT Full Bridge\nTopology", body: "The heart of the INARC 400 IS — an advanced IGBT architecture that delivers stable, efficient power conversion across every weld.", stat: "89%", statLabel: "Efficiency at full load", image: "/Featured_1.jpg", imgSide: "left" },
  { overline: "Precision Engineering", title: "Digital Current\nControl", body: "Precise preset function with real-time digital display. Operators set the exact amperage they need — and the machine holds it.", stat: "400A", statLabel: "Maximum output", image: "/Featured_2.jpg", imgSide: "right" },
  { overline: "Built for Output", title: "Continuous\nPerformance", body: "60% duty cycle at full rated output means 6 minutes of uninterrupted welding in every 10-minute window. Built for production, not just demos.", stat: "60%", statLabel: "Duty cycle", image: "/Featured_3.jpg", imgSide: "left" },
  { overline: "Power Meets Portability", title: "28 Kilograms.\nFull Capability.", body: "High switching frequency engineering strips bulk without compromising power. Move it anywhere the work takes you.", stat: "28", statLabel: "KG total weight", image: "/Featured_4.jpg", imgSide: "right" },
];

export default function ProductShowcase() {
  const sectionRef = useRef(null);
  const imgBoxRef = useRef(null);
  const dotsRef = useRef([]);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      const ctx = gsap.context(() => {
        gsap.utils.toArray(".sc-mob").forEach((p) => {
          gsap.fromTo(p, { opacity: 0, y: 30 }, {
            opacity: 1, y: 0, duration: 0.5,
            scrollTrigger: { trigger: p, start: "top 92%", toggleActions: "play none none none" },
          });
        });
      }, sectionRef);
      return () => ctx.revert();
    }

    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const imgBox = imgBoxRef.current;
      const imgs = imgBox.querySelectorAll(".sc-img");
      const statEls = imgBox.querySelectorAll(".sc-stat");
      const textEls = section.querySelectorAll(".sc-text");
      const dots = dotsRef.current;

      const containerW = section.querySelector(".sc-inner").offsetWidth;
      const imgBoxW = 520;
      const leftX = 0;
      const rightX = containerW - imgBoxW;

      // LONGER holds — each slide gets real reading time
      const HOLD = 0.35;
      const TRANS = 0.04;

      // Much longer scroll distance — 7x viewport for 4 slides
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${window.innerHeight * 7}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Hold slide 0
      masterTl.to({}, { duration: HOLD });

      for (let i = 1; i < slides.length; i++) {
        const prev = i - 1;
        const targetX = slides[i].imgSide === "left" ? leftX : rightX;

        masterTl.to(textEls[prev], { opacity: 0, y: -20, duration: TRANS, ease: "power2.in" });
        masterTl.to(imgBox, { x: targetX, duration: TRANS * 1.2, ease: "power3.inOut" }, "<");
        masterTl.to(imgs[prev], { opacity: 0, duration: TRANS }, "<");
        masterTl.to(imgs[i], { opacity: 1, duration: TRANS }, `<+=${TRANS * 0.3}`);
        masterTl.to(statEls[prev], { opacity: 0, scale: 0.8, duration: TRANS * 0.7 }, "<");
        masterTl.to(statEls[i], { opacity: 1, scale: 1, duration: TRANS * 0.7 }, `<+=${TRANS * 0.3}`);
        if (dots[prev]) masterTl.to(dots[prev], { backgroundColor: "#D2D2D7", duration: 0.01 }, "<");
        if (dots[i]) masterTl.to(dots[i], { backgroundColor: "#0089C5", duration: 0.01 }, "<");
        masterTl.fromTo(textEls[i], { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: TRANS, ease: "power2.out" }, `>-=${TRANS * 0.4}`);
        masterTl.to({}, { duration: HOLD });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="overview" data-testid="product-showcase-section" className="relative bg-[#FAFAFA]">

      {/* DESKTOP */}
      <div className="hidden lg:block relative h-screen overflow-hidden">
        <div className="absolute inset-0 flex items-center">
          <div className="sc-inner w-full max-w-[1440px] mx-auto px-12 xl:px-20 relative" style={{ height: 540 }}>

            {/* Single image viewport — bigger */}
            <div
              ref={imgBoxRef}
              className="absolute top-0 left-0 flex items-center justify-center z-10"
              style={{ width: 520, height: 520, willChange: "transform" }}
            >
              <div className="ambient-glow absolute" style={{ width: 1200, height: 1200, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
              {slides.map((s, i) => (
                <img key={i} src={s.image} alt={s.title}
                  className="sc-img absolute inset-0 w-full h-full object-contain drop-shadow-[0_24px_70px_rgba(0,0,0,0.14)]"
                  style={{ opacity: i === 0 ? 1 : 0, willChange: "opacity" }}
                />
              ))}
              {slides.map((s, i) => (
                <div key={`st-${i}`}
                  className="sc-stat absolute -top-3 -right-8 z-20 bg-white rounded-2xl px-6 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.07)] border border-black/[0.03]"
                  style={{ opacity: i === 0 ? 1 : 0, willChange: "opacity, transform" }}
                >
                  <p className="stat-number text-4xl text-[#0089C5]">{s.stat}</p>
                  <p className="text-[12px] text-[#86868B] mt-0.5">{s.statLabel}</p>
                </div>
              ))}
            </div>

            {/* Stacked text panels */}
            {slides.map((s, i) => (
              <div key={`t-${i}`}
                className="sc-text absolute top-1/2 -translate-y-1/2"
                style={{
                  width: 500,
                  opacity: i === 0 ? 1 : 0,
                  right: s.imgSide === "left" ? 0 : "auto",
                  left: s.imgSide === "right" ? 0 : "auto",
                  willChange: "opacity, transform",
                }}
              >
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-3">{s.overline}</p>
                <h2 className="font-heading font-bold text-[2.8rem] xl:text-[3.2rem] tracking-[-0.035em] leading-[1.06] text-[#1D1D1F] mb-6 whitespace-pre-line">{s.title}</h2>
                <p className="text-[#86868B] text-lg leading-[1.7] max-w-md">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
          {slides.map((_, i) => (
            <div key={i} ref={(el) => (dotsRef.current[i] = el)}
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: i === 0 ? "#0089C5" : "#D2D2D7", transition: "none" }}
              data-testid={`showcase-dot-${i}`}
            />
          ))}
        </div>
      </div>

      {/* MOBILE */}
      <div className="lg:hidden">
        {slides.map((s, i) => (
          <div key={i} className="sc-mob py-16 px-6 opacity-0" data-testid={`showcase-panel-${i}`}>
            <div className="relative max-w-sm mx-auto mb-8">
              <div className="ambient-glow absolute" style={{ width: 300, height: 300, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
              <img src={s.image} alt={s.title} className="relative z-10 w-full h-auto object-contain drop-shadow-[0_16px_40px_rgba(0,0,0,0.1)]" />
              <div className="absolute top-2 right-0 z-20 bg-white rounded-xl px-4 py-2 shadow-md border border-black/[0.03]">
                <p className="stat-number text-xl text-[#0089C5]">{s.stat}</p>
                <p className="text-[10px] text-[#86868B]">{s.statLabel}</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-2">{s.overline}</p>
              <h2 className="font-heading font-bold text-xl tracking-[-0.02em] leading-[1.1] text-[#1D1D1F] mb-3 whitespace-pre-line">{s.title}</h2>
              <p className="text-[#86868B] text-sm leading-relaxed max-w-sm mx-auto">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";

// gsap.registerPlugin(ScrollTrigger);

const images = [
  "/application_1.jpg",
  "/application_2.jpg",
  "/application_3.jpg",
];
const apps = [
  { title: "Fabrication Workshops", desc: "Consistent weld quality through demanding shifts." },
  { title: "Industrial Operations", desc: "Power stability and arc control at scale." },
  { title: "Maintenance & Repair", desc: "Portable power for field operations." },
];

export default function Applications() {
  const ref = useRef(null);
  // useEffect(() => {
  //   const ctx = gsap.context(() => {
  //     // Header — instant
  //     gsap.fromTo(".app-head", { opacity: 0, y: 20 }, {
  //       opacity: 1, y: 0, duration: 0.4,
  //       scrollTrigger: { trigger: ref.current, start: "top 95%", toggleActions: "play none none none" },
  //     });

  //     // Cards — NO scrub, NO delay. Instant reveal with fast toggleActions
  //     gsap.fromTo(".app-card", { opacity: 0, y: 20 }, {
  //       opacity: 1, y: 0, duration: 0.4, stagger: 0.05,
  //       scrollTrigger: { trigger: ".app-grid", start: "top 95%", toggleActions: "play none none none" },
  //     });

  //     // Inner image zoom — subtle, just visual polish (no opacity change)
  //     gsap.utils.toArray(".app-card img").forEach((img) => {
  //       gsap.fromTo(img, { scale: 1.08 }, {
  //         scale: 1,
  //         scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: 2 },
  //       });
  //     });
  //   }, ref);
  //   return () => ctx.revert();
  // }, []);

  return (
    <section ref={ref} id="applications" data-testid={LANDING.applicationsSection} className="py-24 md:py-36 bg-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20">
        <div className="app-head text-center mb-12 ">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-3">Where It Works</p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] text-[#1D1D1F] mb-3">Built for the work that matters.</h2>
          <p className="text-[#86868B] text-base max-w-md mx-auto">Acid and basic electrodes. Environments that demand control.</p>
        </div>
        <div className="app-grid grid grid-cols-1 md:grid-cols-3 gap-4">
          {apps.map((a, i) => (
            <div key={i} className="app-card group relative rounded-2xl overflow-hidden h-80 md:h-[28rem]  cursor-pointer card-elevate" data-testid={`application-card-${i}`}>
              <img src={images[i]} alt={a.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-heading font-bold text-white text-lg md:text-xl mb-1">{a.title}</h3>
                <p className="text-white/65 text-sm">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

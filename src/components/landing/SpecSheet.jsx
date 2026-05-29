import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";
import { Download } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const rows = [
  ["Model", "INARC-400 IS"], ["Input Power", "18.4 KVA"], ["Current Range", "20\u2013400 A"],
  ["Duty Cycle", "60%"], ["Weight", "28 KG"], ["Input Supply", "380\u2013440 V, 3-Phase, 50Hz"],
  ["Efficiency", "89%"], ["Open Circuit Voltage", "75\u201385 V"], ["Power Factor", "0.95"],
  ["Ambient Temperature", "40\u00B0C"], ["Dimensions", "520 \u00D7 290 \u00D7 570 mm"],
];

export default function SpecSheet() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".spec-head", { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, duration: 0.5,
        scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none" },
      });
      gsap.fromTo(".spec-row-a", { opacity: 0, x: -14 }, {
        opacity: 1, x: 0, duration: 0.3, stagger: 0.03,
        scrollTrigger: { trigger: ".spec-tbl", start: "top 88%", toggleActions: "play none none none" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} data-testid={LANDING.specSheetSection} className="py-24 md:py-36 bg-[#FAFAFA]">
      <div className="max-w-[900px] mx-auto px-6 lg:px-12">
        <div className="spec-head flex flex-col md:flex-row md:items-end md:justify-between mb-10 opacity-0">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-2">Technical Reference</p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#1D1D1F]">Full Specifications</h2>
          </div>
          <button className="btn-ghost !py-2 !px-5 !text-xs mt-4 md:mt-0" data-testid="spec-download-btn">
            <Download className="w-3.5 h-3.5" /> Catalogue
          </button>
        </div>
        <div className="spec-tbl rounded-2xl overflow-hidden bg-white border border-black/[0.04]">
          {rows.map(([l, v], i) => (
            <div key={i} className={`spec-row spec-row-a flex items-center justify-between px-6 py-[14px] opacity-0 ${i % 2 === 1 ? "bg-[#FAFAFA]/60" : ""}`} data-testid={`spec-row-${i}`}>
              <span className="text-[#86868B] text-sm">{l}</span>
              <span className="text-[#1D1D1F] text-sm font-heading font-semibold">{v}</span>
            </div>
          ))}
        </div>
        <p className="text-[#C7C7CC] text-xs mt-4 text-center">Specifications may vary. Contact WARPP Engineers for details.</p>
      </div>
    </section>
  );
}

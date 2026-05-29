import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";
import { ArrowUpRight } from "lucide-react";
import { image } from "motion/react-client";

gsap.registerPlugin(ScrollTrigger);

const PRODUCT = "/Hero.png";
const products = [
  { name: "INARC 401", brief: "General industrial applications.", image: "/INARC_401.jpg" },
  { name: "INARC 600", brief: "Heavy-duty industrial operations.", image: "/INARC_600.jpg" },
  { name: "INARC 250", brief: "Maximum performance demands.", image: "/INARCH_250.jpg" },
];

export default function RelatedProducts() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".rel-card", { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, duration: 0.4, stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} data-testid={LANDING.relatedSection} className="py-20 md:py-28 bg-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-2">Explore</p>
            <h2 className="font-heading font-bold text-xl md:text-2xl tracking-[-0.02em] text-[#1D1D1F]">Related Products</h2>
          </div>
          <a href="https://www.warpp.co.in/products/sheilded-metal-arc-welding-machine" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-1 text-[13px] text-[#0089C5] font-medium hover:underline" data-testid="view-all-products-link">
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {products.map((p, i) => (
            <div key={i} className="rel-card group rounded-2xl bg-white border border-black/[0.04] overflow-hidden card-elevate cursor-pointer opacity-0" data-testid={`related-product-${i}`}>
              <div className="bg-[#F5F5F7] flex items-center justify-center">
                <img src={p.image} alt={p.name} className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#C7C7CC]">MMA Welding Machine</p>
                <h3 className="font-heading font-bold text-sm text-[#1D1D1F] mt-1 group-hover:text-[#0089C5] transition-colors">{p.name}</h3>
                <p className="text-[#86868B] text-xs mt-1">{p.brief}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

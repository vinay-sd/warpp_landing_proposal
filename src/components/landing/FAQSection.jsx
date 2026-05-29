import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDING } from "@/constants/testIds";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { q: "What makes the INARC 400 IS suitable for MMA welding?", a: "IGBT-based full bridge topology delivers stable arc performance, easy striking, and precise current control designed specifically for shielded metal arc welding." },
  { q: "Can it run with acid and basic electrodes?", a: "Yes. Designed for reliable performance across both acid and basic electrode types and applications." },
  { q: "What does the 60% duty cycle mean?", a: "The machine operates at full 400A output for 6 minutes in every 10-minute cycle, with 4 minutes cooling. Ample capacity for most industrial tasks." },
  { q: "Does it support remote control?", a: "Standard remote facility included. Optional wired controllers available, including one with digital current display." },
  { q: "What accessories are available?", a: "Wired remote controller, remote with digital display, and power source with integrated wheels for mobility." },
  { q: "How do I get the catalogue?", a: "Download directly from this page or contact WARPP Engineers for detailed documentation and pricing." },
];

export default function FAQSection() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".faq-wrap", { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, duration: 0.6,
        scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="faq" data-testid={LANDING.faqSection} className="py-24 md:py-36 bg-white">
      <div className="max-w-[780px] mx-auto px-6 lg:px-12">
        <div className="faq-wrap opacity-0" style={{ willChange: "transform, opacity" }}>
          <div className="text-center mb-10">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#0089C5] font-semibold mb-3">Support</p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#1D1D1F]">Questions & Answers</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-black/[0.04] rounded-xl px-5 data-[state=open]:border-[#0089C5]/25 data-[state=open]:bg-[#FAFAFA] transition-all duration-300" data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="text-left text-[14px] text-[#1D1D1F] hover:text-[#0089C5] font-medium py-4 hover:no-underline" data-testid={`faq-trigger-${i}`}>
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#86868B] text-sm leading-relaxed pb-4" data-testid={`faq-answer-${i}`}>
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

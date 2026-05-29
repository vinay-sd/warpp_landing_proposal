import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/landing/Navbar";
import Preloader from "@/components/landing/Preloader";
import HeroSection from "@/components/landing/HeroSection";
import ProductShowcase from "@/components/landing/ProductShowcase";
import FeatureScroll from "@/components/landing/FeatureScroll";
import EngineeringProof from "@/components/landing/EngineeringProof";
import Applications from "@/components/landing/Applications";
import Accessories from "@/components/landing/Accessories";
import SpecSheet from "@/components/landing/SpecSheet";
import CTASection from "@/components/landing/CTASection";
import FAQSection from "@/components/landing/FAQSection";
import RelatedProducts from "@/components/landing/RelatedProducts";
import Footer from "@/components/landing/Footer";
import SplashCursor from "@/components/reactbits/SplashCursor";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import CurvedLoop from "@/components/reactbits/CurvedLoop";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const mainRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) {
      const t = setTimeout(() => ScrollTrigger.refresh(), 100);
      return () => clearTimeout(t);
    }
  }, [loaded]);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      {loaded && (
        <div ref={mainRef} className="grain relative bg-[#FAFAFA]">
          {/* Global WebGL cursor effect */}
          {/* <SplashCursor
            RAINBOW_MODE={false}
            COLOR="#0089C5"
            DENSITY_DISSIPATION={4}
            VELOCITY_DISSIPATION={2.5}
            SPLAT_RADIUS={0.18}
          /> */}

          <Navbar />
          <HeroSection />

          {/* CurvedLoop marquee divider */}
          <div className="relative py-6 overflow-hidden border-y border-black/[0.04]">
            <CurvedLoop
              marqueeText="PRECISION ARC ✦ IGBT TECHNOLOGY ✦ 400 AMPERES ✦ WELDING WITHOUT LIMITS ✦"
              speed={1.2}
              curveAmount={60}
              direction="left"
              interactive={true}
              className="curved-brand-text"
            />
            <style>{`
              .curved-brand-text {
                fill: #1D1D1F;
                font-size: 2.8rem;
                font-weight: 800;
                letter-spacing: -0.02em;
              }
            `}</style>
          </div>

          <ProductShowcase />
          <FeatureScroll />

          {/* ScrollVelocity marquee between sections */}
          <div className="bg-[#FAFAFA] border-y border-black/[0.04] py-2">
            <ScrollVelocity
              texts={["INARC 400 IS — WARPP ENGINEERS", "89% EFFICIENCY • 400A • 60% DUTY CYCLE"]}
              velocity={80}
              className="sv-brand"
              parallaxStyle={{ paddingBlock: "4px" }}
            />
            <style>{`
              .sv-brand {
                color: #1D1D1F;
                font-family: 'Archivo Expanded', 'Archivo', sans-serif;
                font-size: 2rem;
                font-weight: 900;
                letter-spacing: -0.04em;
                opacity: 0.9;
              }
              @media(min-width: 768px) {
                .sv-scroller { font-size: 3.5rem !important; }
              }
            `}</style>
          </div>

          <EngineeringProof />
          <Applications />
          <Accessories />
          <SpecSheet />
          <CTASection />
          <FAQSection />
          <RelatedProducts />
          <Footer />
        </div>
      )}
    </>
  );
}
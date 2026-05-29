import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const LOGO_DARK = "https://customer-assets.emergentagent.com/job_cd3d5d13-ba7e-4f34-8bcc-5c22f347cb5d/artifacts/40f28gxk_DarkLogo.png";

export default function Preloader({ onComplete }) {
  const ref = useRef(null);
  const logoRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(ref.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          onComplete: () => {
            if (ref.current) ref.current.style.display = "none";
            onComplete();
          },
        });
      },
    });
    tl.to(logoRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" })
      .to(barRef.current, { scaleX: 1, duration: 1, ease: "power3.inOut" }, "-=0.1")
      .to(logoRef.current, { opacity: 0, y: -10, duration: 0.3 }, "+=0.15");
    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={ref} className="preloader" data-testid="preloader">
      <img
        ref={logoRef}
        src={LOGO_DARK}
        alt="WARPP"
        className="w-36 opacity-0"
      />
      <div className="w-28 h-[2px] bg-[#E8E8ED] mt-8 rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full bg-[#0089C5] rounded-full origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}

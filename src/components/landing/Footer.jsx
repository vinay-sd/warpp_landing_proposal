import { LANDING } from "@/constants/testIds";

const LOGO = "https://customer-assets.emergentagent.com/job_cd3d5d13-ba7e-4f34-8bcc-5c22f347cb5d/artifacts/40f28gxk_DarkLogo.png";
const cols = [
  { title: "Products", links: ["MMA Welding", "TIG Welding", "MIG/MAG Welding", "Plasma Cutting"] },
  { title: "Company", links: ["About WARPP", "Engineering", "Careers", "Contact"] },
  { title: "Support", links: ["Catalogues", "Technical Support", "Dealer Network", "Warranty"] },
];

export default function Footer() {
  return (
    <footer data-testid={LANDING.footer} className="bg-white border-t border-black/[0.04]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-20 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <img src={LOGO} alt="WARPP" className="h-8 w-auto mb-4" />
            <p className="text-[#86868B] text-sm leading-relaxed max-w-xs mb-3">Innovative welding and cutting equipment since 1994.</p>
            <p className="text-[10px] tracking-[0.1em] uppercase text-[#C7C7CC]">Welding Without Limits</p>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <h4 className="text-sm font-medium text-[#1D1D1F] mb-3">{c.title}</h4>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l}><a href="#" className="text-[#86868B] text-sm hover:text-[#0089C5] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-span-2">
            <h4 className="text-sm font-medium text-[#1D1D1F] mb-3">Contact</h4>
            <div className="space-y-2">
              <a href="tel:+918551817744" className="text-[#86868B] text-sm hover:text-[#0089C5] transition-colors block" data-testid="footer-phone">+91 855 181 7744</a>
              <a href="https://wa.me/919702200095" target="_blank" rel="noopener noreferrer" className="text-[#86868B] text-sm hover:text-[#0089C5] transition-colors block" data-testid="footer-whatsapp">WhatsApp</a>
              <a href="https://www.warpp.co.in" target="_blank" rel="noopener noreferrer" className="text-[#86868B] text-sm hover:text-[#0089C5] transition-colors block" data-testid="footer-website">warpp.co.in</a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-5 border-t border-black/[0.03] flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-[#C7C7CC] text-xs">&copy; {new Date().getFullYear()} WARPP Engineers Pvt. Ltd.</p>
          <p className="text-[#E8E8ED] text-xs">INARC 400 IS &mdash; Product Launch</p>
        </div>
      </div>
    </footer>
  );
}

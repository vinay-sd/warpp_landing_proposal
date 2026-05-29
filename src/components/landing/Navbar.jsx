import CardNav from "@/components/reactbits/CardNav";

const LOGO = "https://customer-assets.emergentagent.com/job_cd3d5d13-ba7e-4f34-8bcc-5c22f347cb5d/artifacts/40f28gxk_DarkLogo.png";

const items = [
  {
    label: "Products",
    bgColor: "#0089C5",
    textColor: "#fff",
    links: [
      { label: "MMA / SMAW Welding", ariaLabel: "MMA Welding", href: "#overview" },
      { label: "IGBT Technology", ariaLabel: "IGBT Technology", href: "#overview" },
      { label: "Full Specifications", ariaLabel: "Specifications", href: "#specs" },
    ],
  },
  {
    label: "Features",
    bgColor: "#1D1D1F",
    textColor: "#F5F5F7",
    links: [
      { label: "Easy Arc Striking", ariaLabel: "Arc Striking Feature", href: "#features" },
      { label: "Remote Ready", ariaLabel: "Remote Feature", href: "#features" },
      { label: "Adjustable Force", ariaLabel: "Arc Force Feature", href: "#features" },
    ],
  },
  {
    label: "Contact",
    bgColor: "#F5F5F7",
    textColor: "#1D1D1F",
    links: [
      { label: "Get a Quote", ariaLabel: "Get Quote", href: "#" },
      { label: "Download Catalogue", ariaLabel: "Download", href: "#" },
      { label: "Dealer Network", ariaLabel: "Dealers", href: "#" },
    ],
  },
];

export default function Navbar() {
  return (
    <CardNav
      logo={LOGO}
      logoAlt="WARPP Engineers"
      items={items}
      baseColor="rgba(255,255,255,0.85)"
      menuColor="#1D1D1F"
      buttonBgColor="#0089C5"
      buttonTextColor="#fff"
    />
  );
}
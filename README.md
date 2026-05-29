# WARPP INARC 400 IS — Premium Product Launch Landing Page

A cinematic, scroll-choreographed landing page for the WARPP Engineers INARC 400 IS welding machine. Built with Vite + React + Tailwind CSS + GSAP ScrollTrigger.

## Quick Start

```bash
# Install dependencies
yarn install

# Start dev server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

## Tech Stack

- **Vite** — Fast build tool
- **React 19** — UI framework
- **Tailwind CSS 3** — Utility-first CSS
- **GSAP + ScrollTrigger** — Premium scroll animations
- **Lucide React** — Icons
- **Radix UI** — Accessible accordion component

## Project Structure

```
src/
├── main.jsx                    # Entry point
├── App.jsx                     # Root component
├── App.css                     # Global styles, animations
├── index.css                   # Tailwind + CSS variables
├── lib/utils.js                # cn() helper
├── constants/testIds.js        # Test IDs
├── pages/
│   └── LandingPage.jsx         # Main page orchestrator
└── components/
    ├── ui/accordion.jsx        # Shadcn accordion
    └── landing/
        ├── Preloader.jsx       # Logo + progress bar preloader
        ├── Navbar.jsx          # Floating nav with mobile menu
        ├── HeroSection.jsx     # Cinematic hero with scroll-reveal
        ├── ProductShowcase.jsx # Pinned product showcase (4 slides)
        ├── FeatureScroll.jsx   # Horizontal scroll features
        ├── EngineeringProof.jsx# Dark section with specs
        ├── Applications.jsx    # Use case image cards
        ├── Accessories.jsx     # Accessory cards
        ├── SpecSheet.jsx       # Technical spec table
        ├── CTASection.jsx      # Download/Quote CTA
        ├── FAQSection.jsx      # FAQ accordion
        ├── RelatedProducts.jsx # Related product cards
        └── Footer.jsx          # Footer
```

## Features

- Apple-inspired cinematic scroll storytelling
- Mouse parallax on hero product
- Pinned product showcase with crossfade transitions
- Horizontal scroll feature section
- Grain noise overlay
- Light sweep effects on dark sections
- Card elevation hover effects
- Zero CLS (transforms + opacity only)
- Fully responsive with mobile hamburger menu
- Page preloader animation

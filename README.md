# Afsheen Khan — Portfolio

Built with React + Vite. Awwwards-style animated portfolio for a frontend
developer & UI/UX designer.

## Stack
- React 19 + Vite
- GSAP (ScrollTrigger) for scroll-triggered reveals
- Framer Motion for content/word animations
- Lenis for smooth scrolling
- react-icons (Feather + Simple Icons)

## Setup
```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Before going live
- Replace the placeholder WhatsApp number in `src/sections/Contact.jsx`
  (`WHATSAPP_NUMBER`) with Afsheen's real number, country code only, no
  spaces or `+`.
- Add more entries to `src/sections/Work.jsx` once additional projects
  are ready — currently shows the Todo List project only.
- Hero videos and the project thumbnail are pulled from Cloudinary URLs
  provided in the brief; swap if assets change.

## Structure
```
src/
  components/   shared UI: Navbar, Footer, SeamDivider, SplitHeading,
                BlurText, AnimatedContent, SpotlightCard, StarBorder,
                PixelTransition, LogoLoop, Masonry
  sections/     Hero, About, Experience, Timeline, Skills, Work,
                Contact, CTA
  hooks/        useLenis (smooth scroll + GSAP ticker sync)
  styles/       tokens.css (color/type/spacing design tokens)
```

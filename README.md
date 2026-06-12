# ITRC Corporate Website — AI Agent Reference Guide

> **Company:** International Tobacco Redrying Company (ITRC)  
> **Domain:** itrcpak.com  
> **Stack:** React (Vite) · Tailwind CSS v4 · Framer Motion · GSAP · React Three Fiber  
> **Status:** Framework complete — content slots ready for real data

---

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build
```

---

## Project Structure

```
src/
├── animations/
│   └── variants.js              ← Framer Motion preset variants (fadeInUp, staggerContainer, etc.)
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx           ← Sticky nav, transparent→frosted on scroll, mobile drawer
│   │   ├── Footer.jsx           ← Multi-column footer with socials & newsletter
│   │   └── PageWrapper.jsx      ← Wraps pages with Navbar + Footer + AnimatePresence transition
│   ├── sections/
│   │   ├── home/
│   │   │   ├── HeroSection.jsx          ← Full-viewport hero with R3F canvas
│   │   │   ├── IntroSection.jsx         ← 2-col: text + stat cards
│   │   │   ├── ProductsPreview.jsx      ← 4-column product category cards
│   │   │   ├── FacilitiesPreview.jsx    ← Split: image + text with gold theme
│   │   │   ├── CorporateHighlights.jsx  ← 6-card grid on light bg
│   │   │   ├── WhyChooseUs.jsx          ← Sticky left + scrollable checklist right
│   │   │   └── CtaSection.jsx           ← Full-width dark green CTA banner
│   │   ├── about/
│   │   │   ├── AboutHero.jsx            ← Page hero with breadcrumb
│   │   │   ├── CompanyOverview.jsx      ← Image + text + facts strip
│   │   │   ├── MissionVision.jsx        ← Dual green/gold cards
│   │   │   ├── CoreValues.jsx           ← 6 value cards on light bg
│   │   │   ├── LeadershipGrid.jsx       ← 4-col photo+name+title grid
│   │   │   └── Timeline.jsx             ← Alternating vertical milestone timeline
│   │   ├── products/
│   │   │   ├── ProductsHero.jsx         ← Page hero
│   │   │   ├── ProductCategories.jsx    ← Tabbed category selector + product list
│   │   │   ├── ProductShowcase.jsx      ← Featured + standard product cards
│   │   │   └── ProductGallery.jsx       ← Masonry gallery with lightbox slots
│   │   ├── facilities/
│   │   │   ├── FacilitiesHero.jsx       ← Hero with image bg slot + stats strip
│   │   │   ├── FacilitiesOverview.jsx   ← Text + gold metric cards
│   │   │   ├── InfrastructureShowcase.jsx ← Alternating image-text rows
│   │   │   ├── TechnologySection.jsx    ← Tech feature cards on light bg
│   │   │   ├── ManufacturingProcess.jsx ← 6-step numbered process grid
│   │   │   └── FacilitiesGallery.jsx    ← CSS grid gallery with spanning
│   │   └── contact/
│   │       ├── ContactHero.jsx          ← Light-bg hero
│   │       ├── ContactInfo.jsx          ← 4 glass info cards
│   │       ├── ContactForm.jsx          ← Full form with inquiry type + success state
│   │       ├── OfficeLocations.jsx      ← Map embed slot + location cards
│   │       └── FaqSection.jsx           ← Animated accordion FAQ
│   ├── three/
│   │   └── HeroCanvas.jsx       ← R3F: dual-layer green+gold particle field
│   └── ui/
│       ├── Badge.jsx            ← SectionLabel eyebrow + Badge chip
│       ├── Button.jsx           ← primary / secondary / ghost / gold variants
│       ├── Divider.jsx          ← Divider + VerticalDivider + SectionDivider
│       └── GlassCard.jsx        ← Glassmorphism card (default/green/gold/dark/light)
├── hooks/
│   ├── useScrollReveal.js       ← GSAP ScrollTrigger reveal hook
│   └── useParallax.js           ← GSAP parallax scroll hook
├── pages/
│   ├── Home.jsx                 ← Assembles: HeroSection → IntroSection → ProductsPreview → FacilitiesPreview → CorporateHighlights → WhyChooseUs → CtaSection
│   ├── About.jsx                ← Assembles: AboutHero → CompanyOverview → MissionVision → CoreValues → LeadershipGrid → Timeline → CtaSection
│   ├── Products.jsx             ← Assembles: ProductsHero → ProductCategories → ProductShowcase → ProductGallery → CtaSection
│   ├── Facilities.jsx           ← Assembles: FacilitiesHero → FacilitiesOverview → InfrastructureShowcase → TechnologySection → ManufacturingProcess → FacilitiesGallery → CtaSection
│   └── Contact.jsx              ← Assembles: ContactHero → ContactInfo → ContactForm → OfficeLocations → FaqSection → CtaSection
├── router/
│   └── index.jsx                ← React Router v6: /, /about, /products, /facilities, /contact
├── styles/
│   └── index.css                ← Tailwind v4 @theme tokens + global base styles
├── App.jsx                      ← Root: renders <AppRouter />
└── main.jsx                     ← React DOM entry point
```

---

## Routes

| Path          | Page       | Component          |
|---------------|------------|--------------------|
| `/`           | Home       | `pages/Home.jsx`   |
| `/about`      | About      | `pages/About.jsx`  |
| `/products`   | Products   | `pages/Products.jsx` |
| `/facilities` | Facilities | `pages/Facilities.jsx` |
| `/contact`    | Contact    | `pages/Contact.jsx` |

All routes are wrapped in `PageWrapper` which provides Navbar, Footer, and Framer Motion `AnimatePresence` page transitions.

---

## Design System

### Brand Colors (CSS Custom Properties via `@theme`)

| Token                    | Value                          | Usage                         |
|--------------------------|--------------------------------|-------------------------------|
| `--color-green-brand`    | `#10ad3a`                      | Primary CTAs, badges, icons   |
| `--color-green-dark`     | `#0a7a28`                      | Hover states                  |
| `--color-green-deeper`   | `#064d18`                      | Deep backgrounds               |
| `--color-green-light`    | `#3dcf60`                      | Glow effects                  |
| `--color-gold-brand`     | `#917317`                      | Gold accents, timeline         |
| `--color-gold-light`     | `#c9a940`                      | Hover gold                    |
| `--color-dark-bg`        | `#1c1b1b`                      | Primary dark background        |
| `--color-dark-surface`   | `#242323`                      | Card/elevated surfaces         |
| `--color-light-bg`       | `#f0ebeb`                      | Light sections                 |

### Utility Classes (defined in `index.css`)

| Class                      | Effect                                    |
|----------------------------|-------------------------------------------|
| `.gradient-text-green`     | Green gradient text fill                  |
| `.gradient-text-gold`      | Gold gradient text fill                   |
| `.glass`                   | Frosted white glassmorphism               |
| `.glass-green`             | Green-tinted glassmorphism                |
| `.glass-dark`              | Dark frosted glass (nav/drawer)           |
| `.section-padding`         | `py-24 lg:py-32` standard section spacing |
| `.container-custom`        | Max-width 1280px centered container       |
| `.noise-overlay`           | Subtle SVG noise texture overlay          |
| `.glow-green`              | Green box-shadow glow                     |
| `.glow-gold`               | Gold box-shadow glow                      |

### Typography

| Role     | Font             | Tailwind Class   |
|----------|------------------|------------------|
| Display  | Syne (700–800)   | `font-display`   |
| Body     | Inter (400–600)  | `font-body`      |
| Mono     | JetBrains Mono   | `font-mono`      |

---

## Animation System

### Framer Motion Variants (`src/animations/variants.js`)

Import and use in any component:
```jsx
import { fadeInUp, staggerContainer } from '../animations/variants'

<motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
  <motion.h2 variants={fadeInUp}>Heading</motion.h2>
  <motion.p variants={fadeInUp}>Paragraph</motion.p>
</motion.div>
```

**Available variants:**
- `fadeInUp` — opacity + y: 40→0
- `fadeInDown` — opacity + y: -30→0
- `fadeInLeft` — opacity + x: -50→0
- `fadeInRight` — opacity + x: 50→0
- `fadeIn` — opacity only
- `scaleIn` — opacity + scale: 0.9→1
- `staggerContainer` — stagger children by 0.12s
- `staggerFast` — stagger children by 0.07s
- `pageTransition` — for page-level enter/exit
- `cardHover` — scale 1→1.02, y 0→-6
- `slideInFromBottom` — opacity + y: 60→0
- `revealLine` — scaleX 0→1 for decorative lines

### GSAP Hooks

**`useScrollReveal(options)`** — Attaches GSAP ScrollTrigger to element:
```jsx
import useScrollReveal from '../hooks/useScrollReveal'

function MySection() {
  const ref = useScrollReveal({ from: 'bottom', stagger: true })
  return <div ref={ref}>...</div>
}
```
Options: `from` ('bottom'|'top'|'left'|'right'|'fade'), `distance`, `duration`, `delay`, `start`, `stagger`, `staggerAmt`

**`useParallax(speed)`** — GSAP scrub parallax:
```jsx
const ref = useParallax(0.3) // 0.3 = 30% parallax speed
return <div ref={ref}>...</div>
```

### React Three Fiber (`src/components/three/HeroCanvas.jsx`)
- `ParticleField` — 2,000 green (`#10ad3a`) particles in sphere, slow auto-rotation
- `GoldParticleField` — 600 gold (`#c9a940`) particles, counter-rotation
- Lazy-loaded via `React.lazy()` + `<Suspense>` — no impact on initial load

---

## UI Components

### `<Button>`
```jsx
import Button from '../components/ui/Button'

<Button variant="primary" size="md">Click Me</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="gold">Gold</Button>
<Button href="/contact" icon={<MdArrowRight />}>Link Button</Button>
```
Props: `variant`, `size` (sm/md/lg), `href`, `onClick`, `disabled`, `icon`, `iconPosition`

### `<GlassCard>`
```jsx
import GlassCard from '../components/ui/GlassCard'

<GlassCard variant="green" hoverable animated className="p-6">
  Card content
</GlassCard>
```
Variants: `default` | `green` | `gold` | `dark` | `light`

### `<SectionLabel>` + `<Badge>`
```jsx
import { SectionLabel, Badge } from '../components/ui/Badge'

<SectionLabel label="About ITRC" color="green" align="center" />
<Badge variant="green">Export Grade</Badge>
```

### `<Divider>`
```jsx
import Divider, { VerticalDivider, SectionDivider } from '../components/ui/Divider'

<Divider color="green" />
<SectionDivider flip={false} color="#1c1b1b" />
```

---

## Content Slots Reference

All content is marked with `[CONTENT SLOT]` tags throughout the codebase. Search for this string to find every placeholder:

```bash
grep -r "\[CONTENT SLOT\]" src/
```

### Key slots by page:

**Home:**
- `HeroSection.jsx` — Main headline, sub-headline, eyebrow label, 4 stat values
- `IntroSection.jsx` — 2 intro paragraphs, 4 stat card values
- `ProductsPreview.jsx` — 4 product descriptions
- `FacilitiesPreview.jsx` — Facility description, 3 stat values
- `CorporateHighlights.jsx` — 6 highlight descriptions
- `WhyChooseUs.jsx` — 6 reason descriptions

**About:**
- `CompanyOverview.jsx` — 3 overview paragraphs, founded year, employee count, image
- `MissionVision.jsx` — Mission statement (2 para), Vision statement (2 para)
- `CoreValues.jsx` — 6 value descriptions
- `LeadershipGrid.jsx` — Leader names, titles, photos (4 slots)
- `Timeline.jsx` — 6 milestone years, titles, descriptions

**Products:**
- `ProductCategories.jsx` — Category descriptions + product names, grades, specs
- `ProductShowcase.jsx` — Product names, highlights, tags, descriptions, images
- `ProductGallery.jsx` — 8 gallery images

**Facilities:**
- `FacilitiesHero.jsx` — 4 stat values
- `FacilitiesOverview.jsx` — 3 paragraphs, 4 metric values, facility image
- `InfrastructureShowcase.jsx` — 3 area descriptions + 3 feature lists + 3 images
- `TechnologySection.jsx` — 4 tech feature descriptions + spec badges
- `ManufacturingProcess.jsx` — 6 process step descriptions

**Contact:**
- `ContactInfo.jsx` — Email, phone, address, business hours
- `OfficeLocations.jsx` — Office names, addresses, Google Maps embed URL
- `FaqSection.jsx` — 6 FAQ answers

---

## Integration Slots

### Contact Form Backend
In `src/components/sections/contact/ContactForm.jsx`, the `handleSubmit` function:
```jsx
const handleSubmit = (e) => {
  e.preventDefault()
  // [INTEGRATION SLOT] Replace this with your backend API call:
  // e.g. await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
  // Or use EmailJS: emailjs.sendForm(serviceId, templateId, form)
  // Or Formspree: fetch('https://formspree.io/f/YOUR_ID', { ... })
  setSubmitted(true)
}
```

### Google Maps Embed
In `src/components/sections/contact/OfficeLocations.jsx`:
```jsx
{/* Replace placeholder div with: */}
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%" height="100%"
  style={{ border: 0 }} allowFullScreen loading="lazy"
/>
```

### Adding Real Images
Replace `[Image placeholder div]` patterns with:
```jsx
<img
  src="/assets/images/facility-1.jpg"
  alt="ITRC Processing Facility"
  className="w-full h-full object-cover"
/>
```
Place images in `src/assets/images/`.

---

## Navbar Behavior

| State         | Style                                         |
|---------------|-----------------------------------------------|
| Top of page   | Transparent background                        |
| Scrolled > 60px | Frosted glass (`bg-[#1c1b1b]/90 backdrop-blur-xl`) |
| Active link   | Green text + animated underline               |
| Mobile        | Glassmorphism right-side drawer with stagger  |

---

## Page Section Order

| Page       | Sections (top to bottom)                                                                              |
|------------|-------------------------------------------------------------------------------------------------------|
| Home       | Hero → Intro → Products Preview → Facilities Preview → Corporate Highlights → Why Choose Us → CTA     |
| About      | Hero → Company Overview → Mission & Vision → Core Values → Leadership → Timeline → CTA               |
| Products   | Hero → Product Categories → Product Showcase → Product Gallery → CTA                                 |
| Facilities | Hero → Overview → Infrastructure → Technology → Manufacturing Process → Gallery → CTA                |
| Contact    | Hero → Contact Info → Contact Form → Office Locations → FAQ → CTA                                    |

---

## Adding New Sections

1. Create component in `src/components/sections/[page]/YourSection.jsx`
2. Import and use `SectionLabel`, `GlassCard`, `Button`, `Divider` from `src/components/ui/`
3. Use `motion.div` from `framer-motion` with `variants` from `src/animations/variants.js`
4. Add `useScrollReveal()` hook for GSAP reveal
5. Import and add to the relevant `src/pages/[Page].jsx`

---

## Adding New Pages

1. Create `src/pages/NewPage.jsx`
2. Add route in `src/router/index.jsx`:
   ```jsx
   <Route path="/new-page" element={<NewPage />} />
   ```
3. Add nav link in `src/components/layout/Navbar.jsx` → `navLinks` array
4. Add footer link in `src/components/layout/Footer.jsx` → `footerLinks` object

---

## Tailwind v4 Notes

This project uses **Tailwind CSS v4** with the `@tailwindcss/vite` plugin.

- **No `tailwind.config.js`** — all configuration is in `src/styles/index.css` via `@theme {}`
- **Import:** `@import "tailwindcss"` at top of CSS file
- **Custom tokens** use `--color-*`, `--font-*`, `--shadow-*` CSS custom properties
- **Usage in JSX:** standard Tailwind class names work as normal — `text-green-brand`, etc.

---

## Known Content Gaps (Fill Before Launch)

- [ ] Company founding year → `Timeline.jsx`, `CompanyOverview.jsx`, `FacilitiesHero.jsx`
- [ ] Real phone number → `Footer.jsx`, `CtaSection.jsx`, `ContactInfo.jsx`
- [ ] Real email address → `Footer.jsx`, `ContactInfo.jsx`
- [ ] Real physical address → `Footer.jsx`, `ContactInfo.jsx`, `OfficeLocations.jsx`
- [ ] Leader names + photos → `LeadershipGrid.jsx` (4 slots)
- [ ] All product names, grades, specs → `ProductCategories.jsx`, `ProductShowcase.jsx`
- [ ] Facility/product images → all gallery and image slot components
- [ ] Google Maps embed URL → `OfficeLocations.jsx`
- [ ] Contact form backend → `ContactForm.jsx` `handleSubmit`
- [ ] FAQ answers → `FaqSection.jsx` (6 answers)
- [ ] Social media profile URLs → `Footer.jsx` `socials` array
- [ ] All numeric stats (years, MT capacity, country count) → multiple sections

---

*This README is maintained for AI agent context. Last updated: June 2026.*

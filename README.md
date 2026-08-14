# Skill Match — Landing Page

A responsive React landing page for **Skill Match**, a career development and training
ecosystem connecting Individuals, Companies, Training Providers, and Freelance Trainers.

## Tech Stack

- React 19 + Vite
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    ui/                        Reusable primitives (SectionHeader, PrimaryButton,
                                SecondaryButton, CareerCard, SkillProgress,
                                TrainingCard, PersonaCard)
    Navbar.jsx
    HeroSection.jsx
    PersonaSection.jsx
    CareerJourney.jsx
    HowItWorksSection.jsx
    CareerExplorerSection.jsx
    TrainingMatchSection.jsx
    CompanySection.jsx
    ProviderTrainerSection.jsx
    SkillMatchIntelligenceSection.jsx
    OutcomesSection.jsx
    TestimonialsSection.jsx
    FinalCTA.jsx
    Footer.jsx
  data/
    careers.js                 Career categories, career-path examples, journey stages
    training.js                Training catalogue + filter categories
  App.jsx
  main.jsx
  index.css
```

## Design System

- **Colors**: warm off-white paper background, deep-indigo "Momentum" brand color,
  emerald "Readiness" accent for match scores/growth, amber "Signal" accent for
  highlights and gap warnings.
- **Type**: Space Grotesk (display), Inter (body), IBM Plex Mono (all stats, percentages
  and match scores — reinforces the data-driven, skills-intelligence identity).
- **Signature motif**: the connecting-thread career journey (hero dashboard, the
  Career Journey timeline, and the Skill Match Intelligence network) visually reinforces
  Career -> Skills -> Skill Gap -> Training -> Growth throughout the page.

## Interactive Features

- Sticky navbar with mobile hamburger menu
- Smooth anchor scrolling to section IDs
- Live search filtering in the Career Explorer
- Category filtering in the Training Match section
- Scroll-triggered entrance animations and animated skill progress bars
- Hover micro-interactions on cards and buttons
- Fully responsive from mobile to desktop; respects prefers-reduced-motion

import React from 'react';
import CaseStudyLayout from '../CaseStudyLayout/CaseStudyLayout';
import tpl1 from '../../assets/tp-logo-1.svg'
import tpl2 from '../../assets/tp-logo-2.svg'
import tpl3 from '../../assets/tp-logo-3.svg'
import tpl4 from '../../assets/tp-logo-4.svg'

const TRAVEL_POWER_LOGO_DATA = {
  theme: 'travelpower',
  category: 'Brand Identity & Visual System',
  eyebrow: 'Case Study 07 — Brand Identity & Logo Architecture',
  title: 'Travel Power — Brand Identity',
  tagline: 'Designing a Symbol of Empowerment, Speed & Global Navigation for Offline Travel Professionals',
  overview: {
    product:
      'A complete brand mark, horizontal lockup, and color-typography system created for Travel Power ("Power in Your Hands")—a B2B digital platform connecting offline travel agents with global suppliers.',
    problem:
      'Traditional B2B travel portals rely on dated, generic globe-and-airplane clip art that feels bureaucratic and fails to communicate agency empowerment or fast digital execution.',
    goal:
      'Create an iconic, instantly recognizable emblem that fuses travel navigation, empowerment, and speed—scalable from a 24px mobile app icon to large-format B2B trade show banners.',
    role: 'Brand & Visual Identity Designer',
    responsibilities:
      'Brand Strategy, Concept Sketching, Vector Symbol Construction, Color & Typography System, Lockup Guidelines',
    duration: '2025 – 2026',
    platform: 'Mobile App Icon, Web Portal, Print & B2B Collateral',
    scope: 'Primary Emblem, Horizontal Wordmark Lockup, Color Palette & Typography System',
  },
  research: {
    summary:
      'Analyzing B2B travel aggregators and speaking with independent travel agents revealed that offline agents often feel sidelined by large OTAs. The brand needed to visually embody its core promise—"Power in Your Hands"—by positioning the travel agent as an empowered, connected decision-maker.',
    painPoints: [
      {
        title: 'Clichéd Industry Visuals',
        description:
          'Competitor logos overused swooshing airplanes and generic globes, making B2B travel platforms indistinguishable at a glance.',
      },
      {
        title: 'Disconnect Between Brand Name & Tagline',
        description:
          'Most travel marks communicated destination or transit, missing the "Power in Your Hands" promise of agency control and fast sales.',
      },
      {
        title: 'Mobile App Icon Legibility',
        description:
          'Intricate multi-element illustrations blurred when scaled down to iOS/Android home-screen launcher icons and in-app headers.',
      },
      {
        title: 'Multi-Surface Versatility',
        description:
          'The identity needed both a compact standalone pin emblem for app badges and a balanced horizontal lockup for web portals and invoices.',
      },
    ],
    persona: {
      name: 'Travel Power Brand Positioning',
      demographics: 'B2B Travel Fraternity • Empowering Independent Agencies & Tour Operators',
      problemStatement:
        'Travel Power needed a bold, contemporary brand mark that visually merges geographic navigation ("Travel") with human agency and speed ("Power in Your Hands") so offline travel professionals feel backed by a modern tech partner.',
    },
  },
  designStart: {
    intro:
      'I explored three visual metaphors—a map location pin (destination & global reach), a raised fist ("Power in Your Hands"), and a lightning bolt (instant quotes & digital speed)—and unified them into a single geometric silhouette.',
    wireframes: [
      {
        title: 'Triple-Metaphor Symbol Construction (Pin + Fist + Bolt)',
        notes:
          'Framed an upward-raised fist inside a bold cobalt-blue map pin, seamlessly carving a vibrant orange lightning bolt into the thumb and index-finger contour so negative space forms the hand geometry.',
        image: tpl1, // Import and pass your Logo-SVG 1.png here
      },
      {
        title: 'Horizontal Lockup & Typographic Hierarchy',
        notes:
          'Paired the standalone pin emblem with a bold, geometric sans-serif "TRAVEL POWER" wordmark, separated by a crisp hairline rule above wide-tracked "POWER IN YOUR HANDS" tagline typography.',
        image: tpl2,
      },
    ],
    usabilityFindings: [
      {
        roundTitle: 'Round 1 Reviews (Symbol & Silhouette Testing)',
        points: [
          'Connecting the base of the wrist directly into the bottom point of the map pin anchored the fist and eliminated floating-element clutter.',
          'Using negative-space white cuts between the fingers and lightning bolt kept the emblem crisp even at 32×32px mobile favicon sizes.',
        ],
      },
      {
        roundTitle: 'Round 2 Reviews (Color & Lockup Balance)',
        points: [
          'Pairing Trust Cobalt Blue (#1952D1) with High-Energy Orange (#F58220) created immediate figure-ground separation between the fist and lightning bolt.',
          'Adding a thin horizontal divider between the heavy wordmark and light, wide-tracked tagline gave the lockup executive B2B authority.',
        ],
      },
    ],
  },
  refining: {
    intro:
      'The final vector identity establishes a cohesive visual language that carries directly into the Travel Power mobile UI—driving primary CTAs, active navigation tabs, and onboarding illustrations.',
    mockups: [
      {
        title: 'Primary Horizontal Lockup & Standalone App Badge',
        description:
          'Features the cobalt-blue and orange pin-fist emblem alongside the high-contrast black wordmark and tracked tagline for light surfaces, plus a standalone badge variant for mobile splash screens.',
        image: tpl3, // Import and pass Logo-SVG 1.png here
      },
      {
        title: 'Brand Color & UI System Translation',
        description:
          'Translates the logo’s Cobalt Blue (#1952D1) into primary UI actions/category icons and Energy Orange (#F58220) into key highlights and onboarding illustrations across the 33-screen app.',
        image: tpl4,
      },
    ],
    accessibility: [
      {
        title: 'High-Contrast Wordmark & Emblem Separation',
        detail:
          'Pure black (#000000) wordmark typography and deep cobalt blue (#1952D1) achieve strong WCAG AAA/AA contrast against white backgrounds.',
      },
      {
        title: 'Distinct Dual-Hue & Shape Coding',
        detail:
          'The orange lightning bolt and blue fist are separated by crisp white negative-space channels, keeping the mark legible even in monochrome or grayscale print.',
      },
      {
        title: 'Scalable Geometric Vector Paths',
        detail:
          'Constructed with uniform stroke weights and clean corner radii so the mark renders sharply across mobile screens, PDFs, and signage.',
      },
    ],
  },
  takeaways: {
    impact:
      'Established a memorable, ownable visual identity that differentiates Travel Power in the B2B travel sector and anchors the entire mobile product UI.',
    learned:
      'The strongest logos tell the brand’s story through structural integration rather than decoration—combining the map pin, fist, and lightning bolt into one unified shape made the tagline immediately self-evident.',
    nextSteps: [
      'Create a dark-mode inverted lockup (white wordmark + luminous blue/orange emblem) for dark hero banners.',
      'Develop animated SVG micro-interactions of the lightning-fist pin for mobile splash and quote-confirmation screens.',
      'Document clear-space rules, minimum scale specs, and co-branding guidelines for partner travel agencies.',
    ],
  },
  nextProject: {
    title: 'Travel Power — B2B Mobile App Case Study',
    path: '/projects/travelpower',
  },
};

export default function TravelPowerLogoCaseStudy() {
  return <CaseStudyLayout data={TRAVEL_POWER_LOGO_DATA} />;
}
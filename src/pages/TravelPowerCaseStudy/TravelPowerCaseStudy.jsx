import React from 'react';
import CaseStudyLayout from '../CaseStudyLayout/CaseStudyLayout';
import tp1 from '../../assets/tp-1.svg'
import tp2 from '../../assets/tp-2.svg'
import tp3 from '../../assets/tp-3.svg'
import tp4 from '../../assets/tp-4.svg'

const TRAVEL_POWER_DATA = {
  theme: 'travelpower',
  category: 'B2B Travel Tech & Agency Operations',
  eyebrow: 'Case Study 06 — B2B Travel Fraternity Mobile App',
  title: 'Travel Power',
  tagline: 'The Online Platform Empowering Offline Travel Professionals to Quote, Collaborate & Multiply Sales',
  overview: {
    product:
      'Travel Power is a B2B mobile marketplace and query-management platform built for offline travel agencies and tour operators to submit multi-service travel requests, compare supplier quotes, manage active/archived client queries, and finalize room-by-room bookings.',
    problem:
      'Offline travel agents rely on slow phone calls, scattered WhatsApp threads, and manual spreadsheets to source B2B hotel, flight, visa, and MICE quotes—leading to missed rate deadlines, disorganized passport/PAN collection, and lost sales.',
    goal:
      'Equip offline travel professionals with a mobile-first command center that streamlines agency KYC/GST onboarding, 10-category query creation, side-by-side quote comparison with deadline timers, and structured guest manifest capture.',
    role: 'Lead Mobile UI/UX Designer',
    responsibilities:
      'B2B Workflow Architecture, Multi-Step Onboarding, Query & Quote UX, Component System, Interactive Prototyping',
    duration: '2025 – 2026',
    platform: 'iOS & Android Mobile Application',
    scope: '33+ Mobile Screens (Agency Registration, Query Hub, Quote Comparison & Guest Manifest)',
  },
  research: {
    summary:
      'Conversations with independent travel agents and B2B consolidators showed that speed-to-quote wins deals. Agents juggle multiple client inquiries simultaneously (Maldives, Thailand, Manali, Australia) and need immediate clarity on query status (Pending, On Hold, Completed), quote expiration cutoffs, and age-segmented room occupancy.',
    painPoints: [
      {
        title: 'Fragmented Multi-Service Sourcing',
        description:
          'Agents had to contact separate vendors for Hotels, Flights, Trains, Buses, Visas, Tour Packages, Corporate Events, Conferences, Group Tours, and Cabs.',
      },
      {
        title: 'Missed Quote Confirmation Deadlines',
        description:
          'Supplier rates expire quickly; without clear "Confirm Booking Before" timestamps and hold-status alerts, agents risked losing locked-in B2B inventory.',
      },
      {
        title: 'Complex Room & Child-Age Occupancy Rules',
        description:
          'Hotel pricing depends on exact child age brackets (6–12 years vs. under 6 years) across multiple rooms—causing frequent re-quotes when captured informally.',
      },
      {
        title: 'Cumbersome Agency & Guest Compliance Paperwork',
        description:
          'Collecting GSTIN/PAN credentials during agency onboarding and mapping Passport/PAN uploads per guest room created heavy manual back-and-forth.',
      },
    ],
    persona: {
      name: 'Vikram Malhotra (Founder, Travel Services — Agency #123456)',
      demographics: '36 • Runs an offline retail & corporate travel agency handling 40+ active queries/month',
      problemStatement:
        'Vikram Malhotra is an offline travel agency owner who needs a mobile B2B query and quote-management app with structured room occupancy, deadline tracking, and integrated guest KYC uploads because chasing supplier quotes and client passports over chat slows down bookings.',
    },
  },
  designStart: {
    intro:
      'I structured the mobile experience around a high-visibility Query Dashboard (Active vs. Archive Queries), a 10-category service launcher, and a card-based Quote Comparison flow built for rapid client sign-off.',
    wireframes: [
      {
        title: 'Agency Onboarding & 10-Category Query Builder',
        notes:
          'Designed a 2-step B2B registration flow (Company & PAN profile → Conditional GSTIN & billing details) leading into a unified home hub with a 10-category service grid and age-bracketed room configurator.',
        image: tp1,
      },
      {
        title: 'Side-by-Side Option Quotes & Room-Level Guest Manifest',
        notes:
          'Built swipeable quote cards (Option 1 vs. Option 2) displaying Quote IDs, meal plans, remarks, and explicit confirmation deadlines, followed by room-by-room Adult/Child passport and PAN document uploads.',
        image: tp2,
      },
    ],
    usabilityFindings: [
      {
        roundTitle: 'Round 1 Findings (Query Creation & Filtering)',
        points: [
          'Splitting child counts into "Age between 6 to 12" and "Age less than 6" with "+ Add Room" controls eliminated hotel pricing discrepancies.',
          'Adding urgency selectors ("Instantly", "In a day", "In a few days") helped B2B suppliers prioritize urgent departures.',
        ],
      },
      {
        roundTitle: 'Round 2 Findings (Quote Comparison & Booking Confirmation)',
        points: [
          'Highlighting "Confirm Booking Before [Date | Time]" at the bottom of each quote card created clear action urgency.',
          'Providing "Modify Requirements" and "Cancel the Query" directly beneath quote options prevented agents from creating duplicate queries.',
        ],
      },
    ],
  },
  refining: {
    intro:
      'The interface pairs Travel Power’s energetic royal blue (#1D4ED8 / #0052CC) and vibrant orange (#F97316) brand accents with crisp white cards and semantic status badges (On Hold, Completed, Pending) for effortless scanning on the move.',
    mockups: [
      {
        title: 'B2B Query Command Center & Multi-Criteria Filter Sheet',
        description:
          'Displays Agency ID header, Active/Archive tabs, color-coded query cards (Maldives, Thailand, Australia), destination inspiration carousels, and a 6-parameter filter modal (Status, Date Range, Guest Name, Destination, Category, Query ID).',
        image: tp3,
      },
      {
        title: 'Interactive Hotel Quote Deck & Compliance Checkout',
        description:
          'Features property imagery, Quote ID breakdown, swipeable Option 1 / Option 2 comparisons, room-wise Adult/Child passport fields, PAN/Passport file uploaders, and corporate authorization checkboxes.',
        image: tp4,
      },
    ],
    accessibility: [
      {
        title: 'Semantic Status Badges & Icon Pairing',
        detail:
          'Query states combine distinct background tints (blue "On hold", green "Completed", yellow "Pending") with clear text labels and notification bell indicators.',
      },
      {
        title: 'Thumb-Friendly Steppers & Category Tiles',
        detail:
          'Large 3-column service category cards and oversized "+" / "-" guest age steppers prevent mis-taps during rapid mobile data entry.',
      },
      {
        title: 'Progressive Disclosure for GST & Multi-Room Forms',
        detail:
          'Conditional GSTIN fields and expandable Room 1 / Room 2 guest blocks keep long compliance forms clean and scannable.',
      },
    ],
  },
  takeaways: {
    impact:
      'Unified B2B agency onboarding, 10-category travel sourcing, multi-option quote comparison, and guest KYC verification into a cohesive 33-screen mobile product.',
    learned:
      'Designing for B2B travel intermediaries means balancing speed with precision—capturing exact room/age splits and passport/PAN compliance upfront turns chaotic back-and-forth negotiations into one-tap confirmations.',
    nextSteps: [
      'Add instant white-label PDF/WhatsApp quote sharing so agents can forward Option 1 and Option 2 directly to end travelers without Travel Power branding.',
      'Introduce wallet top-ups and instant payment links inside the Confirm Booking screen.',
      'Add push-notification reminders 2 hours before a quote’s "Confirm Booking Before" deadline expires.',
    ],
  },
  nextProject: {
    title: 'Ekaaya Doc — Enterprise Healthcare SaaS',
    path: '/projects/ekaaya',
  },
};

export default function TravelPowerCaseStudy() {
  return <CaseStudyLayout data={TRAVEL_POWER_DATA} />;
}
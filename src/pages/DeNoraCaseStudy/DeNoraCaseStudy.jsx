import React from 'react';
import CaseStudyLayout from '../CaseStudyLayout/CaseStudyLayout';
import dn1 from '../../assets/dn-1.svg'
import dn2 from '../../assets/dn-2.svg'
import dn3 from '../../assets/dn-3.svg'
import dn4 from '../../assets/dn-4.svg'

const DE_NORA_DATA = {
  theme: 'denora',
  category: 'Industrial Manufacturing & QA SaaS',
  eyebrow: 'Case Study 04 — Enterprise MES & Quality Assurance System',
  title: 'De Nora',
  tagline: 'End-to-End Electrochemical Coating Production, Oven Profiling & QA Compliance Platform',
  overview: {
    product:
      'The De Nora DNT Coating Database (SQL–SAP–GSM) is an industrial Manufacturing Execution & Quality Assurance web application built for shop-floor operators, oven technicians, lab analysts, and QA managers to track electrode coating runs, thermal profiles, X-ray thickness readings, and SAP material specs.',
    problem:
      'Industrial coating operations across batch and conveyor work centers rely on fragmented SAP lookups, manual X-ray spot logs, and disconnected oven telemetry—making it difficult to catch thermal violations, out-of-spec thickness (%LOS), or partial-lot rejections in real time.',
    goal:
      'Unify production order tracking, live multi-channel oven profiling, X-ray thickness recording, and multi-stage QA sign-offs (Tape, SEP, and Post-Bake SEP tests) into one auditable shop-floor system.',
    role: 'Lead UI/UX Designer',
    responsibilities:
      'Enterprise Workflow Architecture, Information Architecture, Wireframing, Design System, Interactive Prototyping',
    duration: '2025 – 2026',
    platform: 'Desktop & Shop-Floor Terminal Web App',
    scope: '53+ Industrial Screens (Main, Oven, Profile, QA, Master & User RBAC)',
  },
  research: {
    summary:
      'Through workflow walkthroughs with coating line operators, lab technicians, and QA approvers, I mapped how a single Production Order splits into Partials across multiple coats. Initially, I assumed operators wanted simplified summary screens; research revealed they needed dense, scannable side-by-side metrics (Side A vs. Side B X-ray readings, 90%/75% spec thresholds, and live thermal curves) on a single screen to make immediate pass/fail decisions on the floor.',
    painPoints: [
      {
        title: 'Thermal Profile & Cure Violations',
        description:
          'Operators lacked real-time visibility into multi-channel oven temperatures (CH1–CH6), risking under-cured or over-baked titanium substrates.',
      },
      {
        title: 'Complex Side A / Side B X-Ray Calculations',
        description:
          'Manually verifying minimum spot readings, standard deviation, gain rates, and %LOS against 90% and 75% thresholds slowed down coat approvals.',
      },
      {
        title: 'Siloed Multi-Stage QA Testing',
        description:
          'Oven Profile, Coating Thickness, Tape Test, SEP Test, and Post-Bake SEP results lived in separate logs, delaying final partial acceptance or ROI (Return/Overcheck) routing.',
      },
      {
        title: 'Strict Role & Master-Data Governance',
        description:
          'QA Analysts, Operators, Supervisors, and Managers required module-level access control alongside governed Master catalogs (Tech IDs, Techniques, ARC, Family, CADS).',
      },
    ],
    persona: {
      name: 'Marcus Vance (Senior QA Engineer & Line Supervisor)',
      demographics: '38 • Oversees Conveyor & Batch Coating Quality at Work Center US005',
      problemStatement:
        'Marcus Vance is a manufacturing QA supervisor who needs a unified production order, thermal profile, and multi-test inspection dashboard because cross-referencing SAP specs, oven charts, and X-ray logs manually delays lot releases and risks compliance misses.',
    },
  },
  designStart: {
    intro:
      'I structured the application around six core operational pillars—Main (Coating Data), Oven, Profile, QA, Master, and Users—using color-coded pass/fail telemetry and modular inspection drawers so operators never lose their place in a production run.',
    wireframes: [
      {
        title: 'Live Coating Oven Data & Time-Temperature Graph',
        notes:
          'Paired a Current vs. Historic run selector with live multi-channel sensor telemetry, batch/zone setpoints, violation tables, and an interactive zoomable Time-Temperature curve.',
        image: dn1,
      },
      {
        title: 'Combined Prod. Orders & Side A/B X-Ray Matrix',
        notes:
          'Designed a high-density inspection view linking SAP material specs, partial statuses (Overcheck/ROI), and a dual-sided X-ray table highlighting %LOS and ITP-058 pass/fail flags.',
        image: dn2,
      },
    ],
    usabilityFindings: [
      {
        roundTitle: 'Round 1 Findings (Shop-Floor Operators)',
        points: [
          'Adding a "New Using Current Run Info" (Clone Oven Run) action eliminated repetitive setpoint entry across consecutive coating cycles.',
          'Auto-calculating 90% and 75% spec thresholds inline prevented manual math errors during X-ray spot recording.',
        ],
      },
      {
        roundTitle: 'Round 2 Findings (QA Approvers & Master Admins)',
        points: [
          'Grouping all five applicable tests (Oven Profile, Thickness, Tape, SEP, Post-Bake SEP) into a unified QA Dashboard checklist accelerated partial sign-offs.',
          'Adding inline validation feedback ("Value Already Exist" vs. "Value Added Successfully") kept Master standard tables free of duplicate entries.',
        ],
      },
    ],
  },
  refining: {
    intro:
      'The final interface uses De Nora’s signature industrial green (#65B32E) for primary actions and active states, paired with high-contrast semantic pass/fail/overcheck badges and clean light-mode tables built for bright factory floor terminals.',
    mockups: [
      {
        title: 'Multi-Test QA Dashboard & Frequency Distribution',
        description:
          'Displays Production Order partial details alongside interactive test cards, thickness histogram charts, SEP amperage tables, and Accept/Reject Partial approval modals.',
        image: dn3,
      },
      {
        title: 'CADS Lookup, Master Standards & Module RBAC',
        description:
          'Connects SQL–SAP–GSM coating specifications (gain rates, bake ranges, ITP standards) with role-based module permissions (Coating, QA, Master, User, Oven).',
        image: dn4,
      },
    ],
    accessibility: [
      {
        title: 'Factory-Floor Glare & Contrast Optimization',
        detail:
          'Crisp light surfaces with dark charcoal typography and bold semantic green/amber/red status pills ensure clear legibility on industrial monitors.',
      },
      {
        title: 'Explicit Multi-Cue Pass/Fail Indicators',
        detail:
          'Every QA test status, thermal violation, and ITP-058 check combines color coding with explicit text badges ("Pass", "Fail", "Overcheck", "Not Checked").',
      },
      {
        title: 'Error-Prevention Modals & Confirmation Guards',
        detail:
          'Critical actions—such as approving/rejecting partials, changing coat numbers, or exporting reports—use clear confirmation dialogs with mandatory comment/status capture.',
      },
    ],
  },
  takeaways: {
    impact:
      'Streamlined end-to-end coating traceability across 53+ screens—connecting SAP material data, live oven telemetry, X-ray thickness analytics, and multi-stage QA approvals in a single workflow.',
    learned:
      'Designing complex industrial MES software taught me that domain precision matters: surfacing exact engineering thresholds (90%/75% spec, StDev, %LOS, zone setpoints) directly at the point of decision empowers operators rather than overwhelming them.',
    nextSteps: [
      'Integrate barcode/QR scanning for instant Production Order and Partial lookup on tablet terminals.',
      'Add automated anomaly alerts when live oven channels drift toward min/max cure limits.',
      'Introduce batch-over-batch statistical process control (SPC) trend dashboards for QA managers.',
    ],
  },
  nextProject: {
    title: 'Ekaaya Doc — Enterprise Healthcare SaaS',
    path: '/projects/ekaaya',
  },
};

export default function DeNoraCaseStudy() {
  return <CaseStudyLayout data={DE_NORA_DATA} />;
}
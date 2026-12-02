import React from 'react';
import CaseStudyLayout from '../CaseStudyLayout/CaseStudyLayout';
import ps1 from '../../assets/ps-1.svg'
import ps2 from '../../assets/ps-2.svg'
import ps3 from '../../assets/ps-3.svg'
import ps4 from '../../assets/ps-4.svg'

const PANTASIGN_DATA = {
  theme: 'pantasign',
  category: 'FinTech, RegTech & Digital Identity SaaS',
  eyebrow: 'Case Study 05 — Paperless DSC Issuance & Support Portal',
  title: 'Pantasign',
  tagline: 'End-to-End Paperless Digital Signature Certificate (DSC) Issuance, Video eKYC & Support Operations Platform',
  overview: {
    product:
      'Pantasign is a CCA-compliant Digital Signature Certificate (DSC) and eKYC web portal enabling individuals, organizations, and document signers to apply for Class 3 certificates, complete PAN/Aadhaar verification, record multilingual video KYC, and pay via Razorpay—paired with an internal support console for application auditing, Paytm transaction tracking, and ticket resolution.',
    problem:
      'Applying for Digital Signature Certificates in India traditionally involves confusing legal forms, strict file-size constraints, fragmented video-recording steps, and high drop-off rates—while support teams struggle to trace stalled eKYC accounts and payment mismatches across disconnected tools.',
    goal:
      'Design a guided 3-step paperless DSC wizard with real-time PAN verification, flexible "Pay Later / Record Later" checkpoints, and a unified Support & Operations dashboard for rapid application and ticket resolution.',
    role: 'Lead UI/UX Designer',
    responsibilities:
      'End-to-End User Flows, Compliance Form Architecture, Wireframing, Component Design, Interactive Prototyping',
    duration: '2025 – 2026',
    platform: 'Responsive Web Application (Applicant & Support Portals)',
    scope: '10+ Core End-to-End Flows (OTP Auth, 3-Step DSC Wizard, Razorpay Checkout & Support Ops)',
  },
  research: {
    summary:
      'Reviewing applicant support tickets and DSC issuance drop-off logs revealed that users rarely abandon due to pricing—they drop off because they do not have scanned documents or a quiet environment for live video verification ready in a single sitting. Simultaneously, support executives needed one place to cross-check Application Numbers, KYC status, Paytm/Razorpay payments, and pending tickets.',
    painPoints: [
      {
        title: 'Rigid Single-Session KYC Drop-Offs',
        description:
          'Applicants without scanned PAN/address proofs or camera access on hand abandoned applications midway instead of completing payment or returning later.',
      },
      {
        title: 'Complex Certificate & Applicant Taxonomies',
        description:
          'First-time buyers struggled to distinguish between Individual, Organization, Document Signer, Existing KYC, Class 3 Sign vs. Encrypt options, and Crypto Token add-ons.',
      },
      {
        title: 'Video Verification Language & Script Friction',
        description:
          'Applicants frequently misread mandatory CCA compliance statements during webcam recording, causing manual QA rejections and rework.',
      },
      {
        title: 'Fragmented Support & Payment Reconciliation',
        description:
          'Support agents had to jump across separate databases to look up stalled KYC accounts, verify Paytm/Razorpay transactions, and resolve attached issue screenshots.',
      },
    ],
    persona: {
      name: 'Ankur Singh (Chartered Accountant & Business Applicant)',
      demographics: '34 • Needs a Class 3 Sign DSC (3-Year Validity) for tax and regulatory filings',
      problemStatement:
        'Ankur Singh is a busy tax professional who needs a fast, paperless PAN-based DSC application flow with clear document checklists and flexible video-recording options because rigid single-session forms and unclear compliance instructions delay urgent statutory filings.',
    },
  },
  designStart: {
    intro:
      'I divided the ecosystem into two focused experiences: a distraction-free, session-timed 3-Step Applicant Wizard (Applicant Details → Document & Video Verification → Agree & Confirm) and a tabbed Support Operations Console (Dashboard, Paytm, Support).',
    wireframes: [
      {
        title: 'Step 1: Applicant Configuration, PAN Verification & Live Summary',
        notes:
          'Combined visual applicant-type cards (Individual, Organization, Document Signer, Existing KYC) with inline PAN/DOB verification badges, a transparent discount/GST Payment Summary card, and an explanatory PAN requirement modal.',
        image: ps1,
      },
      {
        title: 'Step 2 & 3: Multilingual Video KYC & eKYC PIN Sign-Off',
        notes:
          'Added "Upload Later?" and "Record Later?" toggles, a live webcam preview with an on-screen script switcher (English, Hindi, Punjabi, Marathi, Gujarati), and a Section 71 IT Act legal preview before final submission.',
        image: ps2,
      },
    ],
    usabilityFindings: [
      {
        roundTitle: 'Round 1 Findings (Applicant Issuance Flow)',
        points: [
          'Adding "Upload Later?" and "Record Later?" checkboxes alongside a post-order checklist (Payment, Upload Documents, eSign, Video Verification via Web/iOS/Android) dramatically reduced form abandonment.',
          'Displaying a dynamic spoken script in 5 regional languages directly beneath the video recorder cut video-verification retakes.',
        ],
      },
      {
        roundTitle: 'Round 2 Findings (Support & Operations Console)',
        points: [
          'Consolidating Application Search (by App No., Mobile, PAN, Aadhaar, Email, IEC) and KYC Account lookup onto the primary Support Dashboard cut agent resolution time.',
          'Separating Support Tickets into scannable Pending, Replied, and Closed status pills with inline attachment previews streamlined daily ticket triage.',
        ],
      },
    ],
  },
  refining: {
    intro:
      'The visual design pairs Pantasign’s deep forest green (#14532D / #1E6B3B) with soft mint surfaces (#ECFDF5) to project regulatory trust, financial security, and high readability across dense compliance forms and support tables.',
    mockups: [
      {
        title: '3-Step Paperless DSC Wizard & Post-Order Action Hub',
        description:
          'Features OTP + Captcha login, real-time PAN verification checkmarks, sticky Razorpay pricing breakdown (₹4,000 after 20% discount), multilingual video KYC, and an actionable Order Confirmed dashboard.',
        image: ps3,
      },
      {
        title: 'Support Operations, Paytm Ledger & Ticket Management',
        description:
          'Equips support staff with multi-parameter application/KYC search tables, date-filtered Paytm transaction reconciliation, ticket status counters, and self-service profile/password management.',
        image: ps4,
      },
    ],
    accessibility: [
      {
        title: 'Multilingual Spoken KYC Prompts',
        detail:
          'Applicants can switch their mandatory video-verification script between English, Hindi, Punjabi, Marathi, and Gujarati with one click.',
      },
      {
        title: 'Clear Validation & Format Guidance',
        detail:
          'File upload rows explicitly state allowed formats and size limits (JPEG/PNG up to 30KB), while verified PAN/DOB fields display clear confirmation checkmarks.',
      },
      {
        title: 'High-Contrast Status Pills & Session Timer',
        detail:
          'Support tables and applicant headers pair color-coded status dots (Pending for RA, Ready to Download, Rejected) with explicit text labels and a visible session countdown.',
      },
    ],
  },
  takeaways: {
    impact:
      'Transformed a complex regulatory certificate workflow into a guided 3-step self-service journey while giving support teams unified visibility across applications, KYC states, payments, and tickets.',
    learned:
      'In RegTech and FinTech workflows, user trust depends on transparency—showing exact fee breakdowns, upfront document rules, and flexible "complete later" checkpoints keeps users moving forward without anxiety.',
    nextSteps: [
      'Add automated client-side image compression so 30KB photo and PAN uploads never fail due to file size.',
      'Introduce real-time OCR auto-fill when an applicant uploads their PAN card scan.',
      'Build a live status tracker timeline on the Order Confirmed screen so applicants can monitor RA approval without calling support.',
    ],
  },
  nextProject: {
    title: 'Ekaaya Doc — Enterprise Healthcare SaaS',
    path: '/projects/ekaaya',
  },
};

export default function PantasignCaseStudy() {
  return <CaseStudyLayout data={PANTASIGN_DATA} />;
}
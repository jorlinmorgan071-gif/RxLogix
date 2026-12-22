/**
 * RxLogix contest site — single source of truth for copy and metrics.
 *
 * TRUTH-IN-ADVERTISING RULES (see LAUNCH.md):
 * 1. No verified metrics were present in the attached contest brief (the
 *    attachment contained the submission repo + token only). Every
 *    quantitative claim is an ILLUSTRATIVE PLACEHOLDER flagged with an
 *    asterisk and must be replaced with verified figures from the official
 *    RxLogix brief before contest submission.
 * 2. Telemetry figures shown in the UI are SIMULATED demo data; every band
 *    that shows them carries a visible disclosure line.
 * 3. Contact details below were verified against RxLogix's public website
 *    (rxlogix.com) in Dec 2026. The mailing address / phone are pending
 *    client confirmation — see the [TODO] list in LAUNCH.md.
 */

export const BRAND = {
  name: "RxLogix",
  legalName: "RxLogix Corporation",
  tagline: "Enterprise AI for Drug Safety",
  location: "Miami Beach, FL, USA",
  platformName: "RxLogix Safety Intelligence Platform",
} as const;

/** Verified against rxlogix.com (product info / sales / privacy contacts). */
export const CONTACT = {
  emailInfo: "info@rxlogix.com",
  emailSales: "sales@rxlogix.com",
  emailPrivacy: "dpo@rxlogix.com",
  officialSite: "https://rxlogix.com",
  officialPrivacy: "https://rxlogix.com/rxlogix-privacy-policy",
} as const;

export const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Outcomes", href: "#outcomes" },
  { label: "Trust", href: "#trust" },
  { label: "Contact", href: "/contact" },
] as const;

export const HERO = {
  systemTag: "RxLogix Safety Suite · product preview",
  headline: "Enterprise AI for Drug Safety",
  subhead:
    "One platform from case intake to regulatory submission — signals surfaced in hours, not weeks.",
  primaryCta: "Request Demo",
  secondaryCta: "Explore Platform",
  kpis: [
    { value: "3.2M+", label: "cases processed*", tone: "cyan" as const },
    { value: "38%", label: "faster detection*", tone: "teal" as const },
    { value: "99.98%", label: "on-time submissions*", tone: "amber" as const },
  ],
} as const;

export const PIPELINE_NODES = [
  {
    id: "intake",
    index: "01",
    title: "Intake",
    role: "Multi-source intake",
    description: "Cases flow in from call centers, literature, medical inquiries and partners.",
    status: { label: "Receiving", tone: "cyan" as const },
    telemetry: [
      { label: "Channels", value: "14 live" },
      { label: "Queue depth", value: "23" },
      { label: "Auto-extracted", value: "96%" },
    ],
    detail: [
      "E2B(R3), CIOMS I and custom portal ingestion",
      "Duplicate detection across the full case history",
      "Auto-populated fields with reviewer confirmation",
    ],
  },
  {
    id: "triage",
    index: "02",
    title: "Triage",
    role: "Risk-ranked triage",
    description: "Every case is prioritized by severity, latency risk and submission clock.",
    status: { label: "Scoring", tone: "amber" as const },
    telemetry: [
      { label: "SLA at risk", value: "3" },
      { label: "Priority tier", value: "P1–P3" },
      { label: "Reviewer load", value: "Balanced" },
    ],
    detail: [
      "Automatic seriousness and expectedness flagging",
      "Submission clocks per regulator and product",
      "Workload routed by competency and region",
    ],
  },
  {
    id: "signal",
    index: "03",
    title: "Signal Detection",
    role: "AI signal detection",
    description: "Disproportionality and AI models scan cumulative data for emerging risks.",
    status: { label: "Signal validated", tone: "teal" as const },
    telemetry: [
      { label: "New signals", value: "4" },
      { label: "Ref. dataset", value: "18.4M" },
      { label: "Model confidence", value: "0.93" },
    ],
    detail: [
      "Disproportionality statistics with clinical review",
      "AI-ranked potential signals with evidence trails",
      "Signal tracking through validation and decisions",
    ],
  },
  {
    id: "submission",
    index: "04",
    title: "Submission",
    role: "Regulatory submission",
    description: "Validated cases assemble into clean, on-time electronic submissions.",
    status: { label: "Audit ready", tone: "teal" as const },
    telemetry: [
      { label: "Due today", value: "12" },
      { label: "Gate compliance", value: "100%" },
      { label: "Zero data drops", value: "Verified" },
    ],
    detail: [
      "Gateway validations before any submission leaves",
      "Full audit trail on every field and decision",
      "Acknowledgements reconciled automatically",
    ],
  },
] as const;

export const ROLES = [
  {
    id: "pv-ops",
    label: "PV Operations",
    hint: "Case processing & intake",
  },
  {
    id: "signal-safety",
    label: "Signal Safety",
    hint: "Detection & risk management",
  },
  {
    id: "compliance",
    label: "Compliance",
    hint: "Audit & submissions",
  },
] as const;

export type RoleId = (typeof ROLES)[number]["id"];

/** What each role cares about at each lifecycle node — powers the 10-second tour. */
export const ROLE_NOTES: Record<RoleId, Record<string, string>> = {
  "pv-ops": {
    intake: "Your queue stays flat on peak days — intake automation absorbs the surge.",
    triage: "Reviewers open the day pre-ranked; nothing urgent hides at the bottom.",
    signal: "Operations sees signal workload days before it hits the queue.",
    submission: "Gate checks run before humans touch the file, not after.",
  },
  "signal-safety": {
    intake: "Every incoming case is coded consistently — clean input for detection.",
    triage: "Severity flags flow straight into the signal workspace.",
    signal: "Safety physicians review AI-ranked candidates with full evidence trails.",
    submission: "Decisions document themselves for the next PSUR/PBRER.",
  },
  compliance: {
    intake: "Traceability starts at first contact — no orphan data, ever.",
    triage: "Latency risk is scored per regulator before it becomes a finding.",
    signal: "Every validation decision is logged, attributable and exportable.",
    submission: "Submissions leave only after automated gateway validation.",
  },
};

export const OUTCOMES = [
  {
    id: "throughput",
    eyebrow: "Intake automation",
    metric: "96%",
    metricLabel: "auto-extracted case fields*",
    outcome:
      "Automation triages the routine so reviewers spend their hours where clinical judgment matters.",
    preview: "intake" as const,
  },
  {
    id: "signal-speed",
    eyebrow: "Signal detection",
    metric: "38%",
    metricLabel: "faster time-to-signal*",
    outcome:
      "AI-ranked candidates with evidence trails reach safety physicians sooner — with reviewers, not instead of them.",
    preview: "signal" as const,
  },
  {
    id: "compliance",
    eyebrow: "Regulatory compliance",
    metric: "100%",
    metricLabel: "submission gate compliance*",
    outcome:
      "Every case carries a complete, inspectable audit trail from first contact to acknowledged submission.",
    preview: "compliance" as const,
  },
] as const;

/**
 * Capability framing only — NOT certification claims. Each label describes a
 * design target; certified status must be confirmed with RxLogix before any
 * compliance claim is published (see LAUNCH.md TODO list).
 */
export const TRUST_BADGES = [
  { id: "gxp", label: "GxP-aligned", hint: "Workflows built for GxP expectations" },
  { id: "part11", label: "21 CFR Part 11 controls", hint: "Electronic records & signatures" },
  { id: "e2b", label: "ICH E2B(R3)", hint: "Standard case exchange" },
  { id: "gvp", label: "GVP-aligned", hint: "EU good pharmacovigilance practices" },
  { id: "gdpr", label: "GDPR-aware", hint: "Privacy-by-design data handling" },
] as const;

export const SECURITY_POSTURE = [
  { label: "Encryption", value: "At rest & in transit" },
  { label: "Access control", value: "Role-based, least privilege" },
  { label: "Audit logging", value: "Inspectable, exportable" },
  { label: "Data residency", value: "Client-selectable regions" },
] as const;

/**
 * Illustrative roster of the ORGANIZATION TYPES RxLogix serves — not client
 * references. Never present as named customers without written clearance.
 */
export const CLIENT_PROOF = [
  "Top-20 Global Pharma",
  "US Specialty Biopharma",
  "EU Mid-Cap Pharma",
  "Global CRO",
  "APAC Emerging Pharma",
  "Vaccine Manufacturer",
  "Late-Stage Biotech",
];

export const FOOTER_NOTE =
  "*Illustrative metrics pending verification against the official RxLogix contest brief.";

export const FOOTER_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Outcomes", href: "#outcomes" },
  { label: "Trust & Compliance", href: "#trust" },
  { label: "Contact", href: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
] as const;

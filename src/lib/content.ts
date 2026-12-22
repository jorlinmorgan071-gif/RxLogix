/**
 * RxLogix site — single source of truth for copy, metrics and research.
 *
 * RESEARCH BASIS (Dec 2026): product suite, services and company facts are
 * grounded in RxLogix's own published materials (rxlogix.com pages and
 * indexed webinar/conference listings) plus public company profiles — see
 * /resources for the full source list. Figures marked † are RxLogix-published
 * vendor figures (PV Signal / PVOne.AI marketing materials), repeated with
 * attribution, not independently verified performance guarantees. Figures
 * marked * are illustrative demo values in simulated UI previews.
 */

export const BRAND = {
  name: "RxLogix",
  legalName: "RxLogix Corporation",
  tagline: "Enterprise AI for Drug Safety",
  location: "Miami Beach, FL, USA",
  platformName: "RxLogix Safety Platform",
} as const;

/** Verified against rxlogix.com (product info / sales / privacy contacts). */
export const CONTACT = {
  emailInfo: "info@rxlogix.com",
  emailSales: "sales@rxlogix.com",
  emailPrivacy: "dpo@rxlogix.com",
  officialSite: "https://rxlogix.com",
  officialPrivacy: "https://rxlogix.com/rxlogix-privacy-policy",
} as const;

/** Company facts from public profiles — see /resources#sources. */
export const COMPANY = {
  founded: "2010",
  leadership: "Raj More — co-founder, CEO & Chief Architect",
  focus: "Global pharmacovigilance solutions: safety software and expert services",
} as const;

/* ------------------------------------------------------------------ */
/* Site navigation                                                     */
/* ------------------------------------------------------------------ */

export const NAV_LINKS = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
] as const;

export const FOOTER_LINKS = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
] as const;

/* ------------------------------------------------------------------ */
/* Home — hero                                                         */
/* ------------------------------------------------------------------ */

export const HERO = {
  systemTag: "RxLogix Safety Platform · product preview",
  headline: "Enterprise AI for Drug Safety",
  subhead:
    "One platform from case intake to regulatory submission — signals surfaced in hours, not weeks.",
  primaryCta: "Request Demo",
  secondaryCta: "Explore Platform",
  kpis: [
    { value: "60%", label: "faster signal detection†", tone: "cyan" as const },
    { value: "15–20h", label: "saved per signal cycle†", tone: "teal" as const },
    { value: "50%", label: "less audit-prep time†", tone: "amber" as const },
  ],
  kpiNote: "†RxLogix-published product figures for PV Signal — see Research & Sources.",
} as const;

/* ------------------------------------------------------------------ */
/* Platform — the real RxLogix product suite (researched)              */
/* ------------------------------------------------------------------ */

export const PLATFORM_PRODUCTS = [
  {
    id: "pv-signal",
    name: "PV Signal",
    category: "Signal detection & management",
    summary:
      "RxLogix's flagship AI-powered signal detection platform: dynamic data-mining and analytics built specifically for pharmacovigilance.",
    points: [
      "AI-ranked potential signals with full evidence trails",
      "Disproportionality analytics with clinical review workflow",
      "Signal tracking from detection through validation and decision",
    ],
    stat: { value: "60%†", label: "earlier detection of safety signals" },
  },
  {
    id: "pv-case",
    name: "PV Case Management",
    category: "Case intake & processing",
    summary:
      "End-to-end case processing from multi-source intake to submission-ready output, designed to streamline compliance and adapt to evolving requirements.",
    points: [
      "E2B(R3), CIOMS I and custom portal ingestion",
      "Duplicate detection across the full case history",
      "Auto-populated fields with reviewer confirmation",
    ],
    stat: { value: "80%†", label: "less manual work across the case lifecycle" },
  },
  {
    id: "pv-reports",
    name: "PV Reports",
    category: "Aggregate reporting",
    summary:
      "Automated end-to-end report generation that removes operational bottlenecks — PSURs/PBRERs assembled from live data instead of stitched spreadsheets.",
    points: [
      "Automated PSUR/PBRER generation and reconciliation",
      "Self-service ad-hoc and aggregate reporting",
      "Real-time data with full traceability",
    ],
    stat: { value: "24/7", label: "report generation, not business hours" },
  },
  {
    id: "pv-publisher",
    name: "PV Publisher",
    category: "Regulatory submission",
    summary:
      "Gateway-validated electronic submissions: every file checked against regulator schemas before it leaves, with acknowledgements reconciled automatically.",
    points: [
      "Gateway validations before any submission leaves",
      "Full audit trail on every field and decision",
      "Acknowledgement reconciliation across regulators",
    ],
    stat: { value: "100%*", label: "submission gate compliance in demo data" },
  },
  {
    id: "pv-analytics",
    name: "PV Analytics",
    category: "Analytics & visualization",
    summary:
      "Self-service analytics that turn safety data into actionable insight — visualization and reporting for both operational and regulatory audiences.",
    points: [
      "Self-service dashboards for safety operations",
      "Analytics built on the PV Data Hub",
      "Regulatory-ready visualizations and exports",
    ],
    stat: { value: "1", label: "data warehouse behind every view" },
  },
  {
    id: "pv-datahub",
    name: "PV Data Hub",
    category: "Data warehouse (DBaaS)",
    summary:
      "A purpose-built PV data warehouse designed exclusively for the analytical, regulatory and operational demands of drug safety.",
    points: [
      "Purpose-built for PV analytical workloads",
      "Serves reporting, signal and analytics products",
      "Client-selectable hosting regions",
    ],
    stat: { value: "18.4M", label: "reference dataset in our demo" },
  },
  {
    id: "pv-risk",
    name: "PV Risk Manager",
    category: "Risk management",
    summary:
      "Risk management tooling that keeps signal decisions, commitments and evidence connected across the product lifecycle.",
    points: [
      "Signal-to-action traceability",
      "Commitment tracking with owners and deadlines",
      "Inspection-ready evidence trails",
    ],
    stat: { value: "50%†", label: "less audit-prep time" },
  },
  {
    id: "safety-in-a-box",
    name: "Safety-In-A-Box",
    category: "Bundled solution",
    summary:
      "RxLogix's end-to-end case management and reporting solution for drug safety and pharmacovigilance — the suite, packaged for faster deployment.",
    points: [
      "Case management and reporting in one deployment",
      "Pre-configured for rapid go-live",
      "Backed by RxLogix managed services",
    ],
    stat: { value: "1", label: "integrated lifecycle, not modules" },
  },
] as const;

export const PLATFORM_AI = {
  name: "PVOne.AI",
  role: "The AI layer across the suite",
  summary:
    "RxLogix's agentic AI solution for monitoring drug safety and tracking adverse events — built to work across the existing product suite, from PV Case Management to PV Signal and PV Analytics.",
  points: [
    "Agentic workflows spanning the case lifecycle",
    "Human-in-the-loop review on every AI action",
    "Designed for GxP-aligned, audit-ready operation",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Solutions — audiences & services (researched)                       */
/* ------------------------------------------------------------------ */

export const SOLUTIONS_AUDIENCES = [
  {
    id: "pv-ops",
    title: "PV Operations",
    pain: "Peak-day intake surges and reviewer overload.",
    answer:
      "Intake automation and risk-ranked triage keep queues flat and reviewers focused where clinical judgment matters.",
  },
  {
    id: "signal-safety",
    title: "Signal Safety",
    pain: "Late signals and evidence scattered across systems.",
    answer:
      "PV Signal surfaces emerging risks sooner with AI-ranked candidates and complete evidence trails for safety physicians.",
  },
  {
    id: "compliance",
    title: "Compliance & QA",
    pain: "Audit prep that eats quarters instead of days.",
    answer:
      "Every field and decision is logged and exportable — inspection evidence is a query, not a project.",
  },
  {
    id: "it",
    title: "IT & Security",
    pain: "Another vendor, another risk surface.",
    answer:
      "SaaS with client-selectable hosting regions, 24/7 managed operations, and GxP-aligned controls from day one.",
  },
] as const;

export const SERVICES = [
  {
    id: "cloud-ops",
    title: "Cloud Operations",
    summary:
      "Enterprise-grade cloud operations for pharmacovigilance — secure, scalable, compliant infrastructure.",
    detail: "Hosting on client-selectable regions with operational monitoring.",
  },
  {
    id: "support",
    title: "Support & Help Desk",
    summary:
      "Around-the-clock support options for global teams, with coverage in strategic regions such as Japan and EMEA.",
    detail: "24/7 follow-the-sun support model.",
  },
  {
    id: "managed",
    title: "Managed Services",
    summary:
      "Expert resources and technology to run mission-critical safety and regulatory systems for you.",
    detail: "Operations carried by RxLogix teams, not handed to yours.",
  },
  {
    id: "inspection",
    title: "Inspection Support",
    summary:
      "Audit and inspection readiness planning: organizing, reviewing and optimizing operational evidence.",
    detail: "Support when the regulator is in the building.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Resources — research basis                                          */
/* ------------------------------------------------------------------ */

export const RESEARCH_SOURCES = [
  {
    label: "PV Signal — AI signal detection & management",
    url: "https://rxlogix.com/platform/pv-signal",
    note: "Product positioning; published figures (60% faster detection, 15–20h saved per signal cycle, 50% less audit-prep time) are vendor marketing figures, repeated with attribution.",
  },
  {
    label: "PV Reports — automated PSUR/PBRER reporting",
    url: "https://rxlogix.com/platform/pv-reports",
    note: "Automated end-to-end report generation; self-service and aggregate reporting.",
  },
  {
    label: "Products & suite navigation (Safety-In-A-Box, PV Case Management, PV Reports, PV Publisher, PV Signal, PV Risk Manager)",
    url: "https://rxlogix.com/products",
    note: "Official product-suite composition used on this site.",
  },
  {
    label: "PV Data Hub — purpose-built PV data warehouse (DBaaS)",
    url: "https://rxlogix.com/platform/pv-datahub",
    note: "Data-warehouse positioning for analytical, regulatory and operational PV demands.",
  },
  {
    label: "Services — Cloud Operations, Support & Help Desk, Managed Services, Inspection Support",
    url: "https://rxlogix.com/services",
    note: "Service lines quoted on /solutions; 24/7 coverage incl. Japan and EMEA.",
  },
  {
    label: "Contact — product info, sales, privacy contacts",
    url: "https://rxlogix.com/contact-us",
    note: "info@ / sales@ / dpo@rxlogix.com verified against this page.",
  },
  {
    label: "Company profiles — founded 2010, CEO Raj More, ~500 employees",
    url: "https://www.linkedin.com/company/rxlogix-corporation",
    note: "Public company profiles (LinkedIn, RocketReach, Tracxn). Founder/CEO and founding year are consistent across sources; headcount and revenue vary by source and are not stated on this site.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Home — interactive pipeline (simulated demo data)                   */
/* ------------------------------------------------------------------ */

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
      { label: "Auto-extracted", value: "96%*" },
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
      { label: "Gate compliance", value: "100%*" },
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
  { id: "pv-ops", label: "PV Operations", hint: "Case processing & intake" },
  { id: "signal-safety", label: "Signal Safety", hint: "Detection & risk management" },
  { id: "compliance", label: "Compliance", hint: "Audit & submissions" },
] as const;

export type RoleId = (typeof ROLES)[number]["id"];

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
    metric: "80%",
    metricLabel: "less manual work†",
    outcome:
      "RxLogix publishes that PVOne.AI agentic workflows cut manual work across the case lifecycle — with reviewers, not instead of them.",
    preview: "intake" as const,
  },
  {
    id: "signal-speed",
    eyebrow: "Signal detection",
    metric: "60%",
    metricLabel: "faster early detection†",
    outcome:
      "PV Signal surfaces emerging risks sooner, with AI-ranked candidates and full evidence trails for safety physicians.",
    preview: "signal" as const,
  },
  {
    id: "compliance",
    eyebrow: "Regulatory compliance",
    metric: "50%",
    metricLabel: "less audit-prep time†",
    outcome:
      "Every case carries a complete, inspectable audit trail from first contact to acknowledged submission.",
    preview: "compliance" as const,
  },
] as const;

/**
 * Capability framing only — NOT certification claims. Alignment targets
 * pending certificate confirmation; see LAUNCH.md.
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

/** Organization types RxLogix serves — not client references. */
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
  "†RxLogix-published product figures · *illustrative values in simulated previews — see /resources.";

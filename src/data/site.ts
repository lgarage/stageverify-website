export const site = {
  name: "StageVerify",
  title: "StageVerify | Material Staging & Delivery Tracking for Trade Contractors",
  /** Approved hero subheadline — do not change without explicit approval. */
  description: "Stop wasting labor looking for job materials.",
  supportingDescription:
    "StageVerify tracks vendor deliveries from shop arrival to field pickup. See what arrived, where it was staged, what is missing, and what is ready.",
  /** Meta / Open Graph / schema description — product-first, nationwide. */
  seoDescription:
    "StageVerify tracks vendor deliveries from shop arrival to field pickup. See what arrived, where it was staged, what is missing, and what is ready.",
  positioning:
    "Know what is ready before dispatch sends a technician to pick it up.",
  headline: "The material may not be lost. Your labor is.",
  footerDescription:
    "Material staging and pickup verification for trade contractors.",
  url: "https://www.stageverify.com",
  locale: "en_US",
  geo: {
    city: "Green Bay",
    region: "WI",
    regionName: "Wisconsin",
    country: "US",
    /** Business location only — not a primary product-market claim. */
    locationLine: "Based in Green Bay, Wisconsin. Serving trade contractors nationwide.",
    latitude: 44.5133,
    longitude: -88.0133,
  },
  keywords: [
    "material staging software",
    "trade contractor material tracking",
    "shop staging pickup verification",
    "vendor delivery tracking",
    "job material readiness",
    "delivery to pickup visibility",
  ],
} as const;

export const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Capabilities", href: "#features" },
  { label: "Who It's For", href: "#who-its-for" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const sectionCopy = {
  howItWorks: {
    eyebrow: "The workflow",
    title: "One clear trail from delivery to pickup.",
    intro:
      "StageVerify keeps the material handoff clear from vendor delivery to technician pickup.",
  },
  features: {
    eyebrow: "Core benefits",
    title: "Know where material is, whether the job is ready, and what was picked up.",
  },
  whoItsFor: {
    eyebrow: "Who it's for",
    title:
      "Built for HVAC service shops that receive and stage job materials before field pickup — especially shops that stage by job.",
    intro: "It is not a full warehouse WMS.",
    secondary:
      "Also fits other trades with the same workflow: electrical, plumbing, mechanical, controls, and fire protection.",
    multiLocation:
      "Contractors with multiple shop or branch locations can use StageVerify at each location. Pricing and setup apply per physical location.",
  },
  laborCost: {
    eyebrow: "Hidden labor",
    title: "Receiving a delivery still costs money.",
    receivingCost:
      "Receiving isn't free: figuring out which job a delivery belongs to and staging it is paid office, shop, or manager time—even when someone is there to receive it.",
    productScope:
      "StageVerify helps your team see what arrived, where it is, what is missing, and what is ready for the repair or install—not just the time it takes to find one part.",
    calculatorLeadIn:
      "Add the time spent receiving deliveries and hunting parts below to see how much direct wage money may be going out the door.",
  },
  costCalculator: {
    eyebrow: "Optional estimate",
    title: "Rough paid time on receiving, coordinating, and hunting parts",
    summary:
      "Optional: compare entered wage assumptions to subscription cost — not projected savings.",
    intro:
      "Receiving and staging still take shop time. This tool only totals the wages you enter for coordination and searching — it does not subtract unavoidable handling work or StageVerify record-keeping.",
    contextNote:
      "Net value is unknown without pilot data. The Founding Shop Pilot measures whether StageVerify saves more time than it adds.",
    disclaimer:
      "Estimates are based on the time and wage assumptions you enter and are provided for illustrative purposes only. Actual results will vary. StageVerify does not guarantee any specific labor savings, cost savings, productivity improvement, or financial result.",
    disclaimerExclusions:
      "This estimate does not include payroll burden, vehicle costs, return trips, overtime, lost billable capacity, customer delays, StageVerify subscription or setup fees as recoverable savings, or time spent maintaining staging records in StageVerify.",
  },
  catchAll: {
    title: "UPS, FedEx, and USPS deliveries still need a clear path.",
    body:
      "Catch-All keeps unexpected carrier deliveries visible until shop staff identify the job and stage the material.",
  },
  qualification: {
    title: "StageVerify makes the most sense when…",
    customerFit:
      "Use your own wages and workflow to decide whether StageVerify makes sense for your shop. It fits best when paid time is disappearing into receiving deliveries, sorting material to jobs, checking readiness, or hunting parts.",
  },
  readinessExamples: {
    eyebrow: "Realistic example",
    title: "HVAC compressor repair — not ready for pickup",
    description:
      "Two parts received, one still backordered. Dispatch can see the job is incomplete before sending a technician to the shop.",
  },
  shopWorkload: {
    eyebrow: "Shop effort",
    title: "What your team actually does",
    intro:
      "StageVerify does not eliminate receiving or staging. It adds a shared record so people spend less time asking, checking, and hunting on the floor.",
  },
  proveValue: {
    eyebrow: "See the work",
    title: "Example shop activity you could track in StageVerify.",
    intro:
      "Track deliveries, pickups, backorders, missing items, and estimated paid time so managers can compare shop activity with their own wages and the StageVerify subscription.",
  },
  pricing: {
    title: "Simple per-location pricing",
    monthlyPrice: "$79",
    monthlyPeriod: "/month per location",
    includedSpots: "Includes up to 15 staging spots.",
    additionalCapacity:
      "$20/month per additional block of 5 staging spots.",
    setupLabel: "One-time setup",
    setupPrice:
      "$150 per location for up to 15 staging spots — includes on-site shop mapping & labeling in Northeast Wisconsin, or a guided remote setup kit nationwide.",
    setupAboveFifteen:
      "Additional setup fees may apply for locations with more than 15 staging spots.",
    perLocationNote:
      "Each physical shop or branch requires its own StageVerify subscription, one-time setup (on-site shop mapping and labeling in Northeast Wisconsin, or a guided remote setup kit nationwide), and included staging capacity.",
    setupCalculatorLabel:
      "One-time setup (NE WI on-site or nationwide remote kit)",
    setupSummary:
      "Physical staging areas are mapped, marked, and labeled during setup so each StageVerify location has a clearly defined place for material.",
  },
  demo: {
    eyebrow: "Get started",
    title: "Founding Shop Pilot or request a demo",
    intro:
      "Northeast Wisconsin contractors can apply for the pilot. Everyone else can request a demo to learn whether the workflow fits your shop.",
    foundingPilotHeadline: "Founding Shop Pilot — Northeast Wisconsin (5 shops)",
    foundingPilotBody:
      "Free setup and 60 days of subscription at no charge while we measure whether StageVerify saves more coordinated time than it adds in record-keeping. Honest workflow feedback required.",
    pilotPurpose:
      "Purpose: validate whether StageVerify reduces searching, checking, and mis-sent pickups — not to promise ROI from a spreadsheet.",
    pilotEligibility:
      "Eligibility: trade shops in Northeast Wisconsin that receive and stage job materials before field pickup. Limited to five founding shops.",
    pilotAfterTrial:
      "After the pilot period, continuing service is at the standard $79/month per location and approved one-time setup pricing ($150 per location for up to 15 staging spots, unless founding pilot terms already covered setup).",
    requestTypeLabel: "I want to",
    requestTypePilot: "Apply for Founding Shop Pilot (Northeast Wisconsin)",
    requestTypeDemo: "Request a demo (nationwide)",
    pilotSubmit: "Apply for Founding Shop Pilot",
    demoSubmit: "Send demo request",
    successPilot: "Thanks — we’ll follow up about the Founding Shop Pilot.",
    successDemo: "Thanks — we’ll follow up to schedule your demo.",
    error:
      "Something went wrong sending that. Email info@stageverify.com and we’ll get you scheduled.",
    privacy:
      "We use what you submit only to respond to your request. Submissions are delivered through Formspree.",
    unconfigured:
      "Online demo requests are not configured on this build yet. Email info@stageverify.com to schedule.",
  },
  faq: {
    eyebrow: "Common questions",
    title: "Straight answers for the shop.",
    intro:
      "For shops that need a clear material trail—not another complex system.",
  },
} as const;

export const howItWorksSteps = [
  {
    step: 1,
    title: "Material arrives",
    description:
      "Vendor deliveries are tied to the job. Shop staff stage identified material to the right spots.",
  },
  {
    step: 2,
    title: "The office stays informed",
    description:
      "Delivery status, missing items, and readiness stay visible without relying on phone calls or memory.",
  },
  {
    step: 3,
    title: "Technicians know where to go",
    description:
      "Technicians get clear pickup guidance for material assigned to their jobs.",
  },
  {
    step: 4,
    title: "Pickup closes the loop",
    description:
      "Pickup is recorded so material status stays current and the shop stays organized.",
  },
] as const;

export const workflowRoles = [
  {
    role: "Vendor",
    steps: ["Check in the delivery. No app."],
  },
  {
    role: "Technician",
    steps: ["Get pickup guidance for the job. No app."],
  },
  {
    role: "Office",
    steps: ["See what arrived, what’s missing, what’s ready."],
  },
] as const;

export const laborExclusions = [
  "payroll burden",
  "vehicle costs",
  "return trips",
  "overtime",
  "lost billable capacity",
  "customer delays",
  "value of additional technician capacity",
] as const;

export const qualificationSignals = [
  "vendors regularly deliver job materials to your shop",
  "your shop stages material by job before field pickup",
  "technicians spend time hunting parts or asking where material was staged",
  "jobs involve multiple deliveries, vendors, missing items, or backorders",
  "expensive office, shop, manager, or technician time is spent receiving, locating, checking, or sorting material to jobs",
] as const;

export const managementPreview = {
  labels: {
    illustrative: "Illustrative example",
    snapshot: "Example monthly shop activity snapshot",
  },
  summaryMetrics: [
    { value: "48", label: "Deliveries processed" },
    { value: "37", label: "Pickups completed" },
    { value: "6", label: "Backorders identified" },
    {
      value: "9.4 hrs",
      label: "Estimated receiving and parts-hunt time",
      supportingText: "Based on example labor assumptions",
    },
  ],
  lineChart: {
    title: "Receiving and parts-hunt time",
    data: [
      { month: "Jan", value: 16.2 },
      { month: "Feb", value: 14.8 },
      { month: "Mar", value: 13.1 },
      { month: "Apr", value: 11.7 },
      { month: "May", value: 10.3 },
      { month: "Jun", value: 9.4 },
    ],
  },
  barChart: {
    title: "Material issues identified",
    data: [
      { category: "Backorders", value: 6 },
      { category: "Incomplete deliveries", value: 3 },
      { category: "Other material issues", value: 4 },
    ],
  },
  previewNote: "Illustrative example only — not customer data.",
} as const;

export const pricingIncludes = [
  "No long-term commitment",
  "Cancel anytime",
] as const;

export const readinessExampleCards = [
  {
    trade: "HVAC",
    job: "Compressor repair",
    materials: [
      { label: "Compressor", status: "received" as const },
      { label: "Contactor", status: "received" as const },
      { label: "Filter-drier", status: "backordered" as const },
    ],
    pickupStatus: "NOT READY FOR PICKUP",
    supporting:
      "Dispatch can see the filter-drier is still backordered before sending a technician to the shop.",
  },
] as const;

export const shopWorkload = {
  roles: [
    {
      role: "Vendor",
      bullets: [
        "Checks in the delivery using a QR link in the browser — no app install or StageVerify account.",
        "Confirms which job and location the material belongs to when the driver delivers.",
      ],
    },
    {
      role: "Shop staff",
      bullets: [
        "Stages identified material to assigned spots and updates readiness when deliveries are partial or backordered.",
        "Keeps staging locations accurate as material moves — this is ongoing shop work, not automatic.",
      ],
    },
    {
      role: "Office / dispatch",
      bullets: [
        "Sets job, vendor, and staging location before delivery when possible.",
        "Reads readiness on screen instead of calling the floor to ask what arrived.",
      ],
    },
    {
      role: "Technician",
      bullets: [
        "Opens pickup guidance from a link — no app install or account.",
        "Picks up from staged locations when dispatch shows the job is ready.",
      ],
    },
  ],
  integrationTitle: "Alongside ServiceTitan or your current field-service software",
  integrationNote:
    "StageVerify does not replace dispatch, billing, or job scheduling. It tracks the shop material trail from delivery through pickup alongside what you already use.",
  missedCheckInNote:
    "If a vendor skips check-in, shop staff can still log the delivery in StageVerify so the job stays visible.",
  honestClose:
    "StageVerify will add some record-keeping. Whether it saves more time than it adds is what the Founding Shop Pilot is for.",
} as const;

export const primaryCapabilities = [
  {
    title: "Delivery and staging visibility",
    description:
      "See what arrived, which job it belongs to, and where it was staged.",
  },
  {
    title: "Job readiness, missing items, and backorders",
    description:
      "Know what is ready for pickup and what still needs attention before the repair or install.",
  },
  {
    title: "Guided technician pickup",
    description:
      "Send technicians to the right staged material without a hunt through the shop.",
  },
  {
    title: "Catch-All for unexpected carriers",
    description:
      "Keep UPS, FedEx, USPS, and other unexpected carrier deliveries visible until they are identified and staged.",
  },
] as const;

export const secondaryCapabilities = [
  "Multiple vendors and deliveries tied to the same job",
  "Vendor updates kept with the material trail",
  "Pickup verification that closes the handoff",
] as const;

export const faqItems = [
  {
    question: "Will StageVerify save time or add more work for my shop?",
    answer:
      "Receiving and staging material still has to happen. StageVerify adds a shared readiness record so dispatch and technicians spend less time asking, checking, and hunting. Shop staff still stage material, update readiness, and keep locations accurate — we do not promise zero administrative work. The Founding Shop Pilot measures net time saved versus time spent in StageVerify.",
  },
  {
    question: "Does it replace ServiceTitan or my field-service software?",
    answer:
      "No. StageVerify works alongside ServiceTitan and similar systems. It focuses on shop staging, readiness, and pickup — not scheduling, billing, or CRM.",
  },
  {
    question: "Do vendors and technicians need to install anything?",
    answer:
      "No app install or StageVerify account for vendors or technicians. They use browser links and QR scans to check in deliveries or see pickup guidance.",
  },
  {
    question: "What does setup include on-site vs. nationwide?",
    answer:
      "For Northeast Wisconsin shops, the one-time $150 setup (up to 15 staging spots) includes an on-site visit to map your shop in StageVerify and mark and label physical staging areas. Nationwide, the same fee covers a guided remote setup kit — templates, labeling guidance, and a live walk-through so your team can complete mapping and labeling. Additional setup fees may apply when more than 15 staging spots are needed.",
  },
  {
    question: "What is the Founding Shop Pilot?",
    answer:
      "Up to five Northeast Wisconsin trade shops receive free setup and 60 days of subscription at no charge while providing honest workflow feedback. After the pilot, continuing service is at the standard published pricing unless we agree otherwise in writing. Apply using the form above.",
  },
] as const;

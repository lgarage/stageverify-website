export const site = {
  name: "StageVerify",
  title: "StageVerify | Material Staging & Delivery Tracking for Trade Contractors",
  /** Approved hero subheadline — do not change without explicit approval. */
  description:
    "Your suppliers deliver it. StageVerify tells them where to put it. Your technicians know exactly where to find it.",
  supportingDescription:
    "Track deliveries from arrival to pickup without maintaining a traditional inventory system.",
  heroPilotNote:
    "Free pilot available to five qualifying Northeast Wisconsin contractors.",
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
  { label: "Cost Calculator", href: "#cost-calculator" },
  { label: "Capabilities", href: "#features" },
  { label: "Who It's For", href: "#who-its-for" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const sectionCopy = {
  howItWorks: {
    eyebrow: "The workflow",
    title: "From delivery to pickup in four simple steps.",
    intro: "",
    noAppNote:
      "No app installation required for delivery drivers or technicians.",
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
    eyebrow: "Labor cost estimate",
    title: "What's hunting for parts costing your shop?",
    intro:
      "A few minutes spent searching for materials, checking deliveries and answering questions can add up quickly. Enter your own numbers to see what that time costs your business.",
    roleOverlapNote:
      "If one person covers several roles, count the same minutes only once.",
    recoveryScenarioLabel: "Illustrative recovery scenario",
    recoveryScenarioHelp:
      "Hypothetical net time recovered after extra StageVerify admin work. The selected percentage applies across all entered labor.",
    recoveryModelNote:
      "This models direct wage value only — not guaranteed savings or extra revenue. It excludes payroll burden, vehicle costs, and billable capacity. The Founding Shop Pilot lets your shop measure its own workflow.",
    staleResultsNote: "Showing last valid estimate — fix highlighted inputs to update.",
    resetLabel: "Reset to defaults",
    pilotCta: "Try It Free for 60 Days",
    disclaimer:
      "Estimates are based on the time and wage assumptions you enter and are provided for illustrative purposes only. Actual results will vary. StageVerify does not guarantee any specific labor savings, cost savings, productivity improvement, or financial result.",
    disclaimerExclusions:
      "This estimate does not include payroll burden, vehicle costs, return trips, overtime, lost billable capacity, customer delays, or time spent maintaining staging records in StageVerify.",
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
      "Item receipt and job readiness are different. Dispatch can see partial receipt before sending a technician to the shop.",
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
    monthlyPeriod: "/month per physical shop location",
    includedSpots: "Includes up to 15 staging spots per location.",
    additionalCapacity: "$20/month for each additional five staging spots.",
    setupLabel: "Standard one-time setup",
    setupPrice:
      "$150 standard one-time setup for up to 15 staging spots — standard local setup includes shop mapping, QR signage, and initial configuration in Northeast Wisconsin, or a guided remote setup kit nationwide.",
    setupAboveFifteen:
      "Additional setup may apply above 15 staging spots.",
    perLocationNote:
      "Each physical shop or branch is billed separately. No long-term commitment.",
    setupCalculatorLabel:
      "Standard one-time setup (up to 15 spots)",
    setupSummary:
      "Standard local setup includes shop mapping, QR signage, and initial configuration. Nationwide shops use the guided remote setup kit.",
    setupRemoteNote: "Nationwide shops: guided remote setup kit with live walk-through.",
  },
  demo: {
    eyebrow: "Get started",
    title: "Free 60-day Founding Shop Pilot or request a demo",
    intro:
      "Choose whether you are applying for the Northeast Wisconsin pilot or requesting a nationwide demo walkthrough.",
    foundingPilotHeadline: "Free 60-day Founding Shop Pilot",
    foundingPilotBody:
      "Qualifying Northeast Wisconsin trade contractors: free standard setup, 60 days of service at no charge, and honest workflow feedback while you use StageVerify on real deliveries.",
    pilotPurpose:
      "Setup provided during the pilot will not be charged later if you continue at standard pricing.",
    pilotEligibility:
      "Limited to five qualifying Northeast Wisconsin contractors who receive and stage job materials before field pickup.",
    pilotAfterTrial:
      "Optional continuation at $79/month per physical shop location for up to 15 staging spots, plus standard setup only if it was not already completed during the pilot.",
    requestTypeLabel: "I want to",
    requestTypePilot: "Apply for Founding Shop Pilot (Northeast Wisconsin)",
    requestTypeDemo: "Request a nationwide demo",
    pilotSubmit: "Apply for Founding Shop Pilot",
    demoSubmit: "Send demo request",
    demoModeTitle: "Request a nationwide demo",
    successPilot: "Thanks — we’ll follow up about the Founding Shop Pilot.",
    successDemo: "Thanks — we’ll follow up to schedule your demo.",
    error:
      "Something went wrong sending that. Email info@stageverify.com and we’ll get you scheduled.",
    privacy:
      "We use what you submit only to respond to your request. Submissions are delivered through Formspree.",
    unconfiguredPilot:
      "Online requests aren’t available here. Email us to apply for the pilot.",
    unconfiguredDemo:
      "Online requests aren’t available here. Email us to request a demo.",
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
    title: "Your office approves the order.",
    description:
      "StageVerify reads the supplier invoice. Your office reviews it and assigns a staging location.",
    icon: "office",
  },
  {
    step: 2,
    title: "Your supplier stages the delivery.",
    description:
      "The delivery driver scans a QR code, enters their PIN and selects the order. StageVerify tells them exactly where to put the material. Once staged, the driver confirms delivery.",
    icon: "delivery",
  },
  {
    step: 3,
    title: "Dispatch knows what’s ready.",
    description:
      "See what’s arrived, what’s missing and where everything is staged before sending a technician.",
    icon: "dispatch",
  },
  {
    step: 4,
    title: "Your technician confirms pickup.",
    description:
      "The technician locates the material, confirms pickup and frees the staging location for the next delivery once it is empty.",
    icon: "pickup",
  },
] as const;

export const workflowRoles = [
  {
    role: "Office / shop staff",
    steps: [
      "Review parsed invoices, assign spots, and handle exceptions.",
      "Keep staging locations accurate when material moves.",
    ],
  },
  {
    role: "Delivery driver",
    steps: [
      "Scan any valid shop staging QR, enter a PIN, and find the delivery.",
      "Physically stage material at the assigned spot — no second scan at the spot.",
    ],
  },
  {
    role: "Dispatch & technicians",
    steps: [
      "Dispatch checks readiness before sending a tech.",
      "Technicians confirm pickup from a browser link when the job is ready.",
    ],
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

export const readinessProgressionStates = [
  { key: "delivered", label: "Delivered", note: "Item receipt confirmed" },
  { key: "partial", label: "Partially received", note: "Current snapshot" },
  { key: "ready", label: "Ready for pickup", note: "When all required parts arrive" },
  { key: "picked", label: "Picked up", note: "After technician confirms" },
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
    currentProgressionKey: "partial" as const,
    pickupStatus: "Not ready for pickup",
    supporting:
      "Compressor and contactor are received; the filter-drier is still backordered. Dispatch sees the job is not ready — ready for pickup and picked up are later states once the remaining part arrives and the technician confirms pickup.",
  },
] as const;

export const shopWorkload = {
  roles: [
    {
      role: "Office",
      bullets: [
        "Receive and review the parsed supplier invoice, approve the order, and assign the staging spot before delivery arrives.",
        "When every participating delivery follows the workflow, the office does not need to intercept each truck.",
      ],
    },
    {
      role: "Delivery drivers",
      bullets: [
        "Scan any valid shop staging QR, enter a PIN, and find the delivery by scrolling or searching invoice, PO, or job name.",
        "Put material at the assigned spot and confirm on the phone — drivers know where to go without finding someone to ask.",
      ],
    },
    {
      role: "Shop staff",
      bullets: [
        "Handle exceptions: unknown shipments, unexpected carriers, or vendors who skip check-in or do not participate.",
        "Keep spots accurate and update readiness when items are partial or backordered — real ongoing shop work.",
      ],
    },
    {
      role: "Dispatch & technicians",
      bullets: [
        "Dispatch checks readiness on screen instead of calling the floor.",
        "Technicians confirm pickup from a link; the staging spot frees only when it is empty.",
      ],
    },
  ],
  integrationTitle: "Alongside ServiceTitan or your current field-service software",
  integrationNote:
    "StageVerify works alongside ServiceTitan and similar field-service tools. It does not replace scheduling, billing, or CRM, and there is no direct integration claim — it adds a shop material trail from delivery through pickup.",
  missedCheckInNote:
    "Catch-All and shop logging keep unexpected carriers and non-participating vendors visible until staff identify and stage the material.",
  honestClose:
    "StageVerify adds review and record-keeping. Whether net time improves is what you measure in the Founding Shop Pilot.",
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
    question: "How does a delivery driver use StageVerify?",
    answer:
      "The driver scans any valid shop staging QR code, enters their PIN, and finds the delivery by scrolling or searching invoice, PO, or job name. StageVerify shows the assigned spot; the driver puts the material there physically and confirms on their phone. No second scan at the assigned spot is required and no app installation is needed.",
  },
  {
    question: "Will StageVerify save time or add more work for my shop?",
    answer:
      "Your office still reviews invoices and assigns spots; shop staff keep locations accurate and handle exceptions such as unknown shipments or vendors who skip check-in. When participating deliveries follow the workflow, the office does not have to meet every truck. StageVerify does not promise zero admin work — the Founding Shop Pilot helps you measure net time.",
  },
  {
    question: "Does it replace ServiceTitan or my field-service software?",
    answer:
      "No. StageVerify works alongside ServiceTitan and similar tools for shop staging, readiness, and pickup. It does not replace scheduling, billing, or CRM, and there is no direct integration — it complements what you already use.",
  },
  {
    question: "Do vendors and technicians need to install anything?",
    answer:
      "No app install or StageVerify account for delivery drivers or technicians. They use browser links and QR scans in the shop.",
  },
  {
    question: "What does setup include on-site vs. nationwide?",
    answer:
      "Standard $150 setup for up to 15 staging spots includes shop mapping, QR signage, and initial configuration. Northeast Wisconsin shops receive on-site local setup; nationwide shops use a guided remote setup kit with labeling guidance and a live walk-through. Additional setup may apply above 15 spots.",
  },
  {
    question: "How do I apply for the pilot or request a demo?",
    answer:
      "Use the request section on this page: choose Founding Shop Pilot for qualifying Northeast Wisconsin contractors or Request a nationwide demo. If online requests are not available in your build, email info@stageverify.com with the subject line that matches your choice.",
  },
] as const;

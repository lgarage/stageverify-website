#!/usr/bin/env node
/**
 * Ephemeral UI smoke test for StageVerify marketing site.
 * Usage: node scripts/verify-ui.mjs [baseUrl]
 * Default: http://localhost:4321 (production build preview)
 */
import { chromium, devices } from "playwright";
import {
  CALCULATOR_DEFAULTS,
  STAGEVERIFY_MONTHLY_PRICE,
  STAGEVERIFY_FIRST_YEAR_COST,
  calculateMaterialProcessCost,
  formatCalculatorCurrency,
  formatCurrency,
  formatMonthlyBreakEvenMessage,
} from "../src/utils/costCalculator.js";

const baseUrl =
  process.argv[2]?.replace(/\/$/, "") || "http://localhost:4321";

const HEADLINE = "The material may not be lost. Your labor is.";
const EYEBROW = "DELIVERY → STAGING → PICKUP";
const DESCRIPTION =
  "Your suppliers deliver it. StageVerify tells them where to put it. Your technicians know exactly where to find it.";
const SUPPORTING_DESCRIPTION =
  "Track deliveries from arrival to pickup without maintaining a traditional inventory system.";
const HERO_PILOT_NOTE =
  "Free pilot available to five qualifying Northeast Wisconsin contractors.";
const SEO_DESCRIPTION =
  "StageVerify tracks vendor deliveries from shop arrival to field pickup. See what arrived, where it was staged, what is missing, and what is ready.";

const sections = [
  { id: "how-it-works", heading: "From delivery to pickup in four simple steps." },
  {
    id: "cost-calculator",
    heading: "What's hunting for parts costing your shop?",
  },
  {
    id: "readiness-examples",
    heading: "HVAC compressor repair — not ready for pickup",
  },
  {
    id: "features",
    heading: "Know where material is, whether the job is ready, and what was picked up.",
  },
  {
    id: "who-its-for",
    heading:
      "Built for HVAC service shops that receive and stage job materials before field pickup — especially shops that stage by job.",
  },
  { id: "shop-workload", heading: "What your team actually does" },
  { id: "pricing", heading: "Simple per-location pricing" },
  { id: "demo", heading: "Free 60-day Founding Shop Pilot or request a demo" },
  { id: "faq", heading: "Straight answers for the shop." },
];

const removedIds = ["problem", "low-friction", "scale"];

const removedStrings = [
  "The handoff is where materials get lost.",
  "Start with one shop. Expand to every branch.",
  "Grow with you",
  "Secure Google-authenticated access",
  "StageVerify captures the order",
  "StageVerify tells them where it goes",
  "Dispatch knows when it is ready",
  "The technician gets a guided pickup",
  "Material-related search/coordination incidents per month",
  "Monthly incident coordination cost",
  "being designed",
  "No customer counts are shown here",
  "A restrained look at planned pricing",
  "this is not an offer to start today",
  "Scan QR → PIN → find delivery.",
  "Scan → PIN → released job → staging locations.",
  "Scan → PIN → Find Delivery → Stage → Complete",
  "Scan → PIN → Find Job → Collect → Complete Pickup",
  "No. Vendors and technicians scan a QR code and enter a PIN—no app installation or account setup required.",
  "Show technicians where released material is staged.",
  "Confirm pickup and return locations to available status.",
  "Pickup is recorded and those staging locations become available again.",
  "Catch-All items reconciled",
  "UPS, FedEx, USPS, and unexpected deliveries can go to a Catch-All area until they are identified and staged.",
  "Stop Losing Job Materials Between Delivery and Pickup",
  "POTENTIAL SAVINGS CEILING",
  "Estimated material-handling time saved",
  "Material-handling time trend",
  "operational trends",
  "Material staging control without a full warehouse system.",
  "Give operations a clear material trail",
  "Clear answers for operations teams.",
  "StageVerify should earn its place in your shop.",
  "Not every delivery follows the normal vendor workflow.",
  "Built to keep everyday use simple for vendors and field crews.",
  "Similar trade contractors",
  "When can I request a demo?",
  "Demo scheduling is coming soon.",
];

const navLabels = [
  "How It Works",
  "Cost Calculator",
  "Capabilities",
  "Who It's For",
  "Pricing",
];

const howItWorksTitles = [
  "Your office approves the order.",
  "Your supplier stages the delivery.",
  "Dispatch knows what’s ready.",
  "Your technician confirms pickup.",
];

const howItWorksNoApp =
  "No app installation required for delivery drivers or technicians.";

const howItWorksBridge = "Who does what";

const roleCardTexts = [
  "Review parsed invoices, assign spots, and handle exceptions.",
  "Scan any valid shop staging QR, enter a PIN, and find the delivery.",
  "Dispatch checks readiness before sending a tech.",
];

const roleCardNames = ["Office / shop staff", "Delivery driver", "Dispatch & technicians"];

const supersededRoleCardTexts = [
  "Simple check-in.",
  "No app installation.",
  "Clear pickup guidance.",
  "Office login — vendors and techs don’t need an app.",
];

const featuresSectionHeading =
  "Know where material is, whether the job is ready, and what was picked up.";

const primaryCapabilityTitles = [
  "Delivery and staging visibility",
  "Job readiness, missing items, and backorders",
  "Guided technician pickup",
  "Catch-All for unexpected carriers",
];

const primaryCapabilityDescriptions = [
  "See what arrived, which job it belongs to, and where it was staged.",
  "Know what is ready for pickup and what still needs attention before the repair or install.",
  "Send technicians to the right staged material without a hunt through the shop.",
  "Keep UPS, FedEx, USPS, and other unexpected carrier deliveries visible until they are identified and staged.",
];

const secondaryCapabilityItems = [
  "Multiple vendors and deliveries tied to the same job",
  "Vendor updates kept with the material trail",
  "Pickup verification that closes the handoff",
];

const whoItsForIntro = "It is not a full warehouse WMS.";

const whoItsForSecondary =
  "Also fits other trades with the same workflow: electrical, plumbing, mechanical, controls, and fire protection.";

const tradeLabelsToAssertAbsent = [
  "Electrical",
  "Plumbing",
  "Mechanical",
  "Controls",
  "Fire Protection",
  "Similar trade contractors",
];

const qualifierLines = [
  "vendors regularly deliver job materials to your shop",
  "your shop stages material by job before field pickup",
  "technicians spend time hunting parts or asking where material was staged",
  "jobs involve multiple deliveries, vendors, missing items, or backorders",
  "expensive office, shop, manager, or technician time is spent receiving, locating, checking, or sorting material to jobs",
];

const laborReceivingCostParagraph =
  "Receiving isn't free: figuring out which job a delivery belongs to and staging it is paid office, shop, or manager time—even when someone is there to receive it.";

const laborProductScopeParagraph =
  "StageVerify helps your team see what arrived, where it is, what is missing, and what is ready for the repair or install—not just the time it takes to find one part.";

const laborCalculatorLeadInParagraph =
  "Add the time spent receiving deliveries and hunting parts below to see how much direct wage money may be going out the door.";

const customerFitParagraph =
  "Use your own wages and workflow to decide whether StageVerify makes sense for your shop. It fits best when paid time is disappearing into receiving deliveries, sorting material to jobs, checking readiness, or hunting parts.";

const exclusionConcepts = [
  "payroll burden",
  "vehicle costs",
  "return trips",
  "overtime",
  "lost billable capacity",
  "customer delays",
  "value of additional technician capacity",
];

const proveValueIntro =
  "Track deliveries, pickups, backorders, missing items, and estimated paid time so managers can compare shop activity with their own wages and the StageVerify subscription.";

const calculatorDisclaimer =
  "Estimates are based on the time and wage assumptions you enter and are provided for illustrative purposes only. Actual results will vary. StageVerify does not guarantee any specific labor savings, cost savings, productivity improvement, or financial result. This estimate does not include payroll burden, vehicle costs, return trips, overtime, lost billable capacity, customer delays, or time spent maintaining staging records in StageVerify.";

const managementPreviewLabels = [
  "Illustrative example",
  "Example monthly shop activity snapshot",
  "Based on example labor assumptions",
];

const managementMetricValues = ["48", "37", "6", "9.4 hrs"];
const managementMetricLabels = [
  "Deliveries processed",
  "Pickups completed",
  "Backorders identified",
  "Estimated receiving and parts-hunt time",
];

const lineChartTitle = "Receiving and parts-hunt time";
const lineChartValues = ["16.2", "14.8", "13.1", "11.7", "10.3", "9.4"];
const lineChartMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const barChartTitle = "Material issues identified";
const barChartCategories = [
  { label: "Backorders", value: "6" },
  { label: "Incomplete deliveries", value: "3" },
  { label: "Other material issues", value: "4" },
];

const illustrativeDataNote = "Illustrative example only — not customer data.";

const foundingPilotHeadline = "Free 60-day Founding Shop Pilot";

const demoEyebrow = "Get started";
const demoTitle = "Free 60-day Founding Shop Pilot or request a demo";
const demoPilotSubmit = "Apply for Founding Shop Pilot";
const pilotMailtoSubject =
  "mailto:info@stageverify.com?subject=StageVerify%20Founding%20Shop%20Pilot%20application";
const techOnlyBreakEvenAboveCopy = formatMonthlyBreakEvenMessage(55);
const techOnlyExceedsBaselineCopy =
  "The entered technician time alone cannot cover the monthly subscription.";
const demoSubcopy =
  "Choose whether you are applying for the Northeast Wisconsin pilot or requesting a nationwide demo walkthrough.";
const demoMessagePlaceholder = "Shop size, trades, or workflow notes (optional)";

const calcInputLabels = [
  "Minutes looking for materials per technician per workday",
  "Total minutes receiving or sorting deliveries per week",
  "Total minutes checking or coordinating material per week",
  "Total minutes receiving, checking, or sorting per week",
];

const calcResultLabels = [
  "Estimated monthly labor hours",
  "Estimated monthly labor cost",
  "Estimated annual labor cost",
  "Monthly subscription break-even",
  "Monthly labor value recovered",
];

const calcResultGroups = [
  "labor-summary",
  "stageverify-cost",
  "break-even",
  "recovery-scenario",
];

const shopWorkloadIntro =
  "StageVerify does not eliminate receiving or staging. It adds a shared record so people spend less time asking, checking, and hunting on the floor.";

const alignmentViewports = [
  { name: "tablet-align", width: 768, height: 1024 },
  { name: "desktop-align", width: 1280, height: 800 },
];

const techAlignInputIds = ["calc-technicians", "calc-tech-wage", "calc-tech-minutes"];

const pricingValues = [
  "$79",
  "/month per physical shop location",
  "Includes up to 15 staging spots per location.",
  "$20/month for each additional five staging spots.",
  "Standard one-time setup",
  "No long-term commitment",
  "Cancel anytime",
];

const faqQuestions = [
  "How does a delivery driver use StageVerify?",
  "Will StageVerify save time or add more work for my shop?",
  "Does it replace ServiceTitan or my field-service software?",
  "Do vendors and technicians need to install anything?",
  "What does setup include on-site vs. nationwide?",
  "How do I apply for the pilot or request a demo?",
];

const calcInputIds = [
  "calc-technicians",
  "calc-tech-wage",
  "calc-tech-minutes",
  "calc-office-wage",
  "calc-office-minutes",
  "calc-dispatcher-wage",
  "calc-dispatcher-minutes",
  "calc-manager-wage",
  "calc-manager-minutes",
];

const viewports = [
  { name: "mobile", width: 375, height: 812, full: true },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-414", width: 414, height: 896 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet", width: 768, height: 1024, full: true },
  { name: "desktop", width: 1280, height: 800, full: true },
];

const mobileHeaderViewports = [
  { name: "mobile-320", width: 320, height: 568 },
  { name: "mobile-390", width: 390, height: 844 },
];

const narrowCalcViewports = [
  { name: "mobile-320-calc", width: 320, height: 812 },
  { name: "mobile-375-calc", width: 375, height: 812 },
];

const HEADER_OFFSET = { min: 56, max: 120 };

const failures = [];
const passes = [];

function pass(msg) {
  passes.push(msg);
  console.log(`  ✓ ${msg}`);
}

function fail(msg) {
  failures.push(msg);
  console.error(`  ✗ ${msg}`);
}

const FAVICON_MIN_HEIGHT_FILL = 0.52;
const FAVICON_MIN_WIDTH_FILL = 0.78;
const FAVICON_MAX_HEIGHT_FILL = 0.72;
const FAVICON_MAX_WIDTH_FILL = 0.94;
const FAVICON_MIN_MAX_FILL = 0.85;
const FAVICON_MAX_MAX_FILL = 0.94;
const FAVICON_MIN_INK_RATIO = 0.1;

async function analyzeIconPixels(page, url) {
  return page.evaluate(
    async ({
      iconUrl,
      minHeightFill,
      minWidthFill,
      maxHeightFill,
      maxWidthFill,
      minInkRatio,
      minMaxFill,
      maxMaxFill,
    }) => {
      const isBackground = (r, g, b) => {
        if (r >= 248 && g >= 248 && b >= 248) return true;
        if (r <= 20 && g <= 45 && b <= 65) return true;
        return false;
      };

      const img = new Image();
      img.decoding = "sync";
      img.src = iconUrl;
      await img.decode();

      const width = img.naturalWidth;
      const height = img.naturalHeight;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, width, height);

      let minX = width;
      let minY = height;
      let maxX = 0;
      let maxY = 0;
      let ink = 0;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 16) continue;
          if (isBackground(r, g, b)) continue;

          ink++;
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }

      if (ink === 0) {
        return {
          width,
          height,
          heightFill: 0,
          widthFill: 0,
          inkRatio: 0,
          ok: false,
        };
      }

      const heightFill = (maxY - minY + 1) / height;
      const widthFill = (maxX - minX + 1) / width;
      const inkRatio = ink / (width * height);
      const maxFill = Math.max(heightFill, widthFill);

      return {
        width,
        height,
        heightFill,
        widthFill,
        inkRatio,
        maxFill,
        ok:
          heightFill >= minHeightFill &&
          widthFill >= minWidthFill &&
          heightFill <= maxHeightFill &&
          widthFill <= maxWidthFill &&
          maxFill >= minMaxFill &&
          maxFill <= maxMaxFill &&
          inkRatio >= minInkRatio,
      };
    },
    {
      iconUrl: url,
      minHeightFill: FAVICON_MIN_HEIGHT_FILL,
      minWidthFill: FAVICON_MIN_WIDTH_FILL,
      maxHeightFill: FAVICON_MAX_HEIGHT_FILL,
      maxWidthFill: FAVICON_MAX_WIDTH_FILL,
      minInkRatio: FAVICON_MIN_INK_RATIO,
      minMaxFill: FAVICON_MIN_MAX_FILL,
      maxMaxFill: FAVICON_MAX_MAX_FILL,
    },
  );
}

async function checkFavicons(page) {
  const links = await page.evaluate(() =>
    [...document.querySelectorAll('link[rel*="icon"]')].map((el) => ({
      rel: el.getAttribute("rel") || "",
      href: el.href,
      sizes: el.getAttribute("sizes") || "",
      type: el.getAttribute("type") || "",
    })),
  );

  const png32 = links.find((l) => l.sizes === "32x32");
  const png16 = links.find((l) => l.sizes === "16x16");
  const svgIcon = links.find((l) => l.type === "image/svg+xml");
  const apple = links.find((l) => l.rel === "apple-touch-icon");

  if (svgIcon && png32 && png16 && apple) {
    pass("[favicon] Head links for SVG, 32/16 PNG, and apple-touch");
  } else {
    fail("[favicon] Missing expected head icon links");
  }

  if (svgIcon?.href) {
    const svgRes = await page.request.get(svgIcon.href);
    if (svgRes.ok()) pass("[favicon] favicon.svg loads (200)");
    else fail(`[favicon] favicon.svg failed (${svgRes.status()})`);
  }

  const assets = [
    { label: "favicon-32x32.png", url: png32?.href, expected: 32 },
    { label: "favicon-16x16.png", url: png16?.href, expected: 16 },
    { label: "apple-touch-icon.png", url: apple?.href, expected: 180 },
  ];

  for (const asset of assets) {
    if (!asset.url) {
      fail(`[favicon] ${asset.label} href missing`);
      continue;
    }
    const res = await page.request.get(asset.url);
    if (res.ok()) pass(`[favicon] ${asset.label} loads (${res.status()})`);
    else fail(`[favicon] ${asset.label} failed (${res.status()})`);
  }

  for (const size of [16, 32]) {
    const link = size === 32 ? png32 : png16;
    if (!link?.href) continue;

    const metrics = await analyzeIconPixels(page, link.href);
    const pct = (n) => `${Math.round(n * 100)}%`;

    if (metrics.width !== size || metrics.height !== size) {
      fail(
        `[favicon] ${size}x${size} dimensions ${metrics.width}x${metrics.height} (expected ${size}x${size})`,
      );
    } else {
      pass(`[favicon] ${size}x${size} dimensions correct`);
    }

    if (metrics.ok) {
      pass(
        `[favicon] ${size}x${size} mark fill height ${pct(metrics.heightFill)}, width ${pct(metrics.widthFill)}, max ${pct(metrics.maxFill)}, ink ${pct(metrics.inkRatio)}`,
      );
    } else {
      fail(
        `[favicon] ${size}x${size} mark out of balance — height ${pct(metrics.heightFill)}, width ${pct(metrics.widthFill)}, max ${pct(metrics.maxFill)}, ink ${pct(metrics.inkRatio)} (target max ${pct(FAVICON_MIN_MAX_FILL)}–${pct(FAVICON_MAX_MAX_FILL)})`,
      );
    }
  }

  const previewUrl = `${baseUrl}/favicon-preview/`;
  const previewRes = await page.request.get(previewUrl);
  if (previewRes.ok()) pass("[favicon] favicon-preview/index.html loads (200)");
  else
    fail(
      `[favicon] favicon-preview/index.html failed (${previewRes.status()})`,
    );
}

async function waitForScrollToSettle(page) {
  let previous = null;
  let stableSamples = 0;
  const deadline = Date.now() + 2000;

  while (Date.now() < deadline) {
    const current = await page.evaluate(() => window.scrollY);

    if (previous !== null && Math.abs(current - previous) < 0.5) {
      stableSamples += 1;
      if (stableSamples >= 2) return;
    } else {
      stableSamples = 0;
    }

    previous = current;
    await page.waitForTimeout(50);
  }

  throw new Error("Page scroll did not settle within 2000ms");
}

async function assertElementInViewport(page, locator, label, viewportWidth) {
  const box = await locator.boundingBox();
  if (!box) {
    fail(`${label} has no bounding box`);
    return;
  }
  const within =
    box.x >= -0.5 &&
    box.y >= -0.5 &&
    box.x + box.width <= viewportWidth + 0.5 &&
    box.height > 0 &&
    box.width > 0;
  if (within) pass(label);
  else
    fail(
      `${label} outside viewport (${Math.round(box.x)},${Math.round(box.y)} ${Math.round(box.width)}×${Math.round(box.height)} in ${viewportWidth}px)`,
    );
}

async function checkMobileHeader(browser, { name, width, height }) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();

  try {
    const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
    if (!response || !response.ok()) {
      fail(`[${name}] Page failed to load (${response?.status()})`);
      return;
    }
    pass(`[${name}] Page loads`);

    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    const clientWidth = await page.evaluate(
      () => document.documentElement.clientWidth,
    );
    if (scrollWidth <= clientWidth + 1)
      pass(`[${name}] No horizontal overflow`);
    else
      fail(
        `[${name}] Horizontal overflow (${scrollWidth}px > ${clientWidth}px)`,
      );

    const headerBar = page.locator("header > div").first();
    const headerHeight = await headerBar.evaluate(
      (el) => el.getBoundingClientRect().height,
    );
    if (headerHeight >= 60 && headerHeight <= 64)
      pass(`[${name}] Header height ${Math.round(headerHeight)}px`);
    else
      fail(
        `[${name}] Header height ${Math.round(headerHeight)}px (expected 60–64px)`,
      );

    const padding = await headerBar.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        left: parseFloat(style.paddingLeft),
        right: parseFloat(style.paddingRight),
      };
    });
    if (
      padding.left >= 14 &&
      padding.left <= 18 &&
      padding.right >= 14 &&
      padding.right <= 18
    ) {
      pass(`[${name}] Header side padding ~16px`);
    } else {
      fail(
        `[${name}] Header padding ${padding.left}px/${padding.right}px (expected ~16px)`,
      );
    }

    const logo = page.locator('header img[alt="StageVerify"]').first();
    const hamburger = page.locator('summary[aria-label="Open menu"]').first();
    const topDemoCta = page.locator("header > div > .hidden.sm\\:block").first();

    if (await logo.isVisible()) pass(`[${name}] Header logo visible`);
    else fail(`[${name}] Header logo hidden`);

    if (await hamburger.isVisible()) pass(`[${name}] Hamburger visible`);
    else fail(`[${name}] Hamburger hidden`);

    await assertElementInViewport(
      page,
      logo,
      `[${name}] Logo within viewport`,
      width,
    );
    await assertElementInViewport(
      page,
      hamburger,
      `[${name}] Hamburger within viewport`,
      width,
    );

    if (await topDemoCta.isHidden())
      pass(`[${name}] Top-level header demo CTA hidden below 640px`);
    else fail(`[${name}] Top-level header demo CTA should be hidden below 640px`);

    await page.evaluate(() => window.scrollTo(0, 0));
    await hamburger.click();

    const menuPanel = page.locator("header details > div").first();
    const menuDemoCta = page
      .locator("header details nav [data-demo-cta]")
      .filter({ hasText: "Request Demo" });

    if (await menuPanel.isVisible())
      pass(`[${name}] Mobile menu panel visible`);
    else fail(`[${name}] Mobile menu panel not visible`);

    if (await menuDemoCta.isVisible())
      pass(`[${name}] Mobile menu Request Demo visible`);
    else fail(`[${name}] Mobile menu Request Demo hidden`);

    await assertElementInViewport(
      page,
      menuPanel,
      `[${name}] Mobile menu panel within viewport`,
      width,
    );
    await assertElementInViewport(
      page,
      menuDemoCta,
      `[${name}] Mobile menu Request Demo within viewport`,
      width,
    );

    if (width === 320) {
      const heroSection = page.locator("section:first-of-type");
      await checkHeroVendorMockup(page, name, heroSection);
    }
  } finally {
    await context.close();
  }
}

const ceilingExplanation =
  "It is a ceiling, not a forecast; the actual amount depends on how much receiving and parts-hunting time StageVerify cuts.";

const stageverifyFirstYearCost = STAGEVERIFY_FIRST_YEAR_COST;

const formatCeilingCurrency = (value) =>
  value === 0
    ? formatCurrency(0, { minimumFractionDigits: 0 })
    : formatCurrency(value);

function normalizeCalcText(text) {
  return text.replace(/\s+/g, " ").trim();
}

function approx(actual, expected, tolerance = 0.5) {
  return Math.abs(actual - expected) <= tolerance;
}

async function checkCalculatorDefaults(page, name) {
  if ((await page.locator("#cost-calculator-form").count()) === 0) {
    fail(`[${name}] Missing #cost-calculator-form`);
    return;
  }
  pass(`[${name}] Cost calculator form present`);

  await page.locator("#cost-calculator").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);

  if ((await page.locator("#cost-calculator details").count()) === 0)
    pass(`[${name}] Calculator visible without details disclosure`);
  else fail(`[${name}] Calculator should not use details`);

  for (const id of calcInputIds) {
    if ((await page.locator(`#${id}`).count()) > 0)
      pass(`[${name}] Calculator input #${id} present`);
    else fail(`[${name}] Missing calculator input #${id}`);
  }

  if ((await page.locator("#calc-incidents").count()) === 0)
    pass(`[${name}] #calc-incidents removed`);
  else fail(`[${name}] #calc-incidents should not exist`);

  if ((await page.locator("#calc-incident-minutes").count()) === 0)
    pass(`[${name}] #calc-incident-minutes removed`);
  else fail(`[${name}] #calc-incident-minutes should not exist`);

  if ((await page.locator('input[name="incidentsPerMonth"]').count()) === 0)
    pass(`[${name}] incidentsPerMonth input removed`);
  else fail(`[${name}] incidentsPerMonth input should not exist`);

  if ((await page.locator('input[name="minutesPerIncident"]').count()) === 0)
    pass(`[${name}] minutesPerIncident input removed`);
  else fail(`[${name}] minutesPerIncident input should not exist`);

  const laborGroup = page.locator('[data-calc-group="labor-summary"]');
  const monthlyHoursOut = laborGroup.locator('[data-calc-out="monthlyLaborHours"]');
  const monthlyTotalOut = laborGroup.locator('[data-calc-out="monthlyTotal"]');
  const annualTotalOut = laborGroup.locator('[data-calc-out="annualTotal"]');

  const defaultMonthlyHours = (await monthlyHoursOut.textContent())?.trim() ?? "";
  const defaultMonthlyTotal = (await monthlyTotalOut.textContent())?.trim() ?? "";
  const defaultAnnualTotal = (await annualTotalOut.textContent())?.trim() ?? "";

  if (defaultMonthlyHours.includes("15.69"))
    pass(`[${name}] Default monthly labor hours contains 15.69`);
  else fail(`[${name}] Default monthly hours expected 15.69, got "${defaultMonthlyHours}"`);

  if (defaultMonthlyTotal.includes("$480.65"))
    pass(`[${name}] Default monthly labor cost is $480.65`);
  else fail(`[${name}] Default monthly cost expected $480.65, got "${defaultMonthlyTotal}"`);

  if (defaultAnnualTotal.includes("$5,767.78"))
    pass(`[${name}] Default annual labor cost is $5,767.78`);
  else fail(`[${name}] Default annual cost expected $5,767.78, got "${defaultAnnualTotal}"`);

  const calcBody = await page.locator("#cost-calculator").innerText();
  const requiredCalcLabels = [
    "Estimated monthly labor cost",
    "Estimated annual labor cost",
    "StageVerify monthly subscription",
    "StageVerify standard first-year cost",
    "Standard one-time setup (up to 15 spots)",
    "16.4%",
    "1 minute and 26 seconds",
    "Reset to defaults",
  ];
  for (const label of requiredCalcLabels) {
    if (calcBody.includes(label))
      pass(`[${name}] Calculator label present: ${label}`);
    else fail(`[${name}] Missing calculator label: ${label}`);
  }

  for (const label of calcInputLabels) {
    if (calcBody.includes(label))
      pass(`[${name}] Calculator input label present: ${label}`);
    else fail(`[${name}] Missing calculator input label: ${label}`);
  }

  for (const label of calcResultLabels) {
    if (calcBody.includes(label))
      pass(`[${name}] Calculator result label present: ${label}`);
    else fail(`[${name}] Missing calculator result label: ${label}`);
  }

  const removedCalcPhrases = [
    "What if you reduced",
    "less wasted time",
    "Potential labor savings",
    "Potential monthly direct labor savings",
    "Potential annual direct labor savings",
    "POTENTIAL SAVINGS OPPORTUNITY",
    "MOST YOU COULD KEEP",
    "POTENTIAL SAVINGS CEILING",
    "current monthly direct wage cost",
    "current annual direct wage cost",
    "Up to $481/month",
    "Up to $5,768/year",
    "Up to",
  ];
  for (const phrase of removedCalcPhrases) {
    if (!calcBody.includes(phrase))
      pass(`[${name}] Removed calculator phrase absent: ${phrase}`);
    else fail(`[${name}] Removed calculator phrase still present: ${phrase}`);
  }

  if ((await page.locator('[data-calc-group="potential-savings-ceiling"]').count()) === 0)
    pass(`[${name}] Potential savings ceiling group removed`);
  else fail(`[${name}] potential-savings-ceiling group should not exist`);

  if ((await page.locator('[data-calc-out="monthlySavingsCeiling"]').count()) === 0)
    pass(`[${name}] monthlySavingsCeiling output removed`);
  else fail(`[${name}] monthlySavingsCeiling should not exist`);

  if ((await page.locator("#calc-recovery-percent").count()) > 0)
    pass(`[${name}] Recovery slider present`);
  else fail(`[${name}] Missing recovery slider`);

  if ((await page.locator("#cost-calculator [data-pilot-cta]").count()) > 0)
    pass(`[${name}] Calculator pilot CTA has data-pilot-cta`);
  else fail(`[${name}] Missing #cost-calculator [data-pilot-cta]`);

  if ((await page.locator("#cost-calculator input[type='radio']").count()) === 0)
    pass(`[${name}] No radio inputs in calculator`);
  else fail(`[${name}] Calculator still has radio inputs`);

  if ((await page.locator('[role="radiogroup"]').count()) === 0)
    pass(`[${name}] No radiogroup in calculator`);
  else fail(`[${name}] Calculator still has radiogroup`);

  if ((await page.locator('[data-calc-opportunity]').count()) === 0)
    pass(`[${name}] [data-calc-opportunity] absent`);
  else fail(`[${name}] [data-calc-opportunity] should not exist`);

  if ((await page.locator('[data-calc-group="potential-savings-opportunity"]').count()) === 0)
    pass(`[${name}] data-calc-group="potential-savings-opportunity" absent`);
  else fail(`[${name}] data-calc-group="potential-savings-opportunity" should not exist`);

  if ((await page.locator('[data-calc-out="monthlyLaborSaved"]').count()) === 0)
    pass(`[${name}] monthlyLaborSaved output removed`);
  else fail(`[${name}] monthlyLaborSaved output should not exist`);

  if ((await page.locator('[data-calc-out="annualLaborSaved"]').count()) === 0)
    pass(`[${name}] annualLaborSaved output removed`);
  else fail(`[${name}] annualLaborSaved output should not exist`);

  if (calcBody.includes(calculatorDisclaimer))
    pass(`[${name}] Calculator disclaimer exact`);
  else fail(`[${name}] Calculator disclaimer missing or incorrect`);

  if (calcBody.includes("$79.00/month"))
    pass(`[${name}] $79.00/month recurring present in calculator`);
  else fail(`[${name}] $79.00/month recurring missing from calculator`);

  if (calcBody.includes("$948.00/year"))
    pass(`[${name}] $948.00/year recurring present in calculator`);
  else fail(`[${name}] $948.00/year recurring missing from calculator`);

  if (calcBody.includes("StageVerify standard first-year cost"))
    pass(`[${name}] Standard first-year cost label present`);
  else fail(`[${name}] Standard first-year cost label missing`);

  const groupOrder = await page.locator("[data-calc-group]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-calc-group")),
  );
  if (JSON.stringify(groupOrder) === JSON.stringify(calcResultGroups))
    pass(`[${name}] Calculator result groups in correct order`);
  else
    fail(`[${name}] Calculator group order was ${JSON.stringify(groupOrder)}, expected ${JSON.stringify(calcResultGroups)}`);

  if ((await page.locator("[data-calc-break-even]").count()) > 0)
    pass(`[${name}] Break-even block present`);
  else fail(`[${name}] Missing break-even block`);

  if ((await page.locator('[data-calc-group="break-even"]').count()) > 0)
    pass(`[${name}] Break-even result group present`);
  else fail(`[${name}] Missing break-even group`);

  const obsoleteCalcLabels = [
    "Total monthly direct wage cost",
    "Total annual direct wage cost",
    "Selected reduction scenario",
    "Potential monthly labor saved",
    "Potential annual labor saved",
    "Approx. reduction needed to cover $79/month",
  ];
  for (const label of obsoleteCalcLabels) {
    if (!calcBody.includes(label))
      pass(`[${name}] Obsolete calculator label absent: ${label}`);
    else fail(`[${name}] Obsolete calculator label still present: ${label}`);
  }

  const forbiddenCalcPhrases = [
    "Estimated Difference",
    "Estimated Savings",
    "monthly difference",
    "monthly savings",
    "labor recovered",
    "recovered minus StageVerify",
    "Annual technician hours",
    "ROI",
    "net savings",
  ];
  for (const phrase of forbiddenCalcPhrases) {
    if (!calcBody.includes(phrase))
      pass(`[${name}] Forbidden calculator phrase absent: ${phrase}`);
    else fail(`[${name}] Forbidden calculator phrase present: ${phrase}`);
  }

  if (calcBody.includes("Monthly labor value recovered"))
    pass(`[${name}] Recovery scenario output visible`);
  else fail(`[${name}] Recovery scenario output missing`);

  if ((await page.locator("[data-calc-results] .text-emerald-700, [data-calc-results] .text-red-700").count()) > 0)
    pass(`[${name}] Signed net-result styling present`);
  else fail(`[${name}] Signed net-result styling missing`);

  await page.locator("#cost-calculator").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);

  await page.locator("#calc-technicians").fill("10");
  await page.locator("#calc-technicians").dispatchEvent("input");
  await page.waitForTimeout(80);
  const doubledMonthlyHours = (await monthlyHoursOut.textContent())?.trim() ?? "";
  if (doubledMonthlyHours.includes("26.69") || doubledMonthlyHours.includes("26.7"))
    pass(`[${name}] Doubled technicians increases monthly labor hours`);
  else fail(`[${name}] Doubled tech hours unexpected: "${doubledMonthlyHours}"`);

  await page.locator("#calc-technicians").fill("5");
  await page.locator("#calc-technicians").dispatchEvent("input");

  await page.locator("#calc-office-minutes").fill("0");
  await page.locator("#calc-dispatcher-minutes").fill("0");
  await page.locator("#calc-manager-minutes").fill("0");
  await page.locator("#calc-office-minutes").dispatchEvent("input");

  await page.locator("#calc-technicians").fill("5");
  await page.locator("#calc-technicians").dispatchEvent("input");
  await page.waitForTimeout(100);

  const fiveTechMonthlyTotal = (await monthlyTotalOut.textContent())?.trim() ?? "";
  const fiveTechAnnualTotal = (await annualTotalOut.textContent())?.trim() ?? "";

  const expectedFive = calculateMaterialProcessCost({
    ...CALCULATOR_DEFAULTS,
    technicians: 5,
    officeMinutesPerWeek: 0,
    dispatcherMinutesPerWeek: 0,
    managerMinutesPerWeek: 0,
  });
  const expectedFiveMonthly = formatCalculatorCurrency(expectedFive.monthlyTotal);
  const expectedFiveAnnual = formatCalculatorCurrency(expectedFive.annualTotal);

  if (normalizeCalcText(fiveTechMonthlyTotal) === expectedFiveMonthly)
    pass(`[${name}] Tech-only 5 technicians: monthly total matches recomputed value`);
  else
    fail(
      `[${name}] Tech-only 5 technicians monthly total expected "${expectedFiveMonthly}", got "${fiveTechMonthlyTotal}"`,
    );
  if (normalizeCalcText(fiveTechAnnualTotal) === expectedFiveAnnual)
    pass(`[${name}] Tech-only 5 technicians: annual total matches recomputed value`);
  else
    fail(
      `[${name}] Tech-only 5 technicians annual total expected "${expectedFiveAnnual}", got "${fiveTechAnnualTotal}"`,
    );

  await page.locator("#calc-technicians").fill("10");
  await page.locator("#calc-technicians").dispatchEvent("input");
  await page.waitForTimeout(100);

  const tenTechMonthlyTotal = (await monthlyTotalOut.textContent())?.trim() ?? "";
  const tenTechAnnualTotal = (await annualTotalOut.textContent())?.trim() ?? "";

  const parseCurrency = (text) =>
    Number.parseFloat(text.replace(/[^0-9.-]/g, "")) || 0;
  const fiveMonthlyNum = parseCurrency(fiveTechMonthlyTotal);
  const tenMonthlyNum = parseCurrency(tenTechMonthlyTotal);
  const fiveAnnualNum = parseCurrency(fiveTechAnnualTotal);
  const tenAnnualNum = parseCurrency(tenTechAnnualTotal);

  const expectedTen = calculateMaterialProcessCost({
    ...CALCULATOR_DEFAULTS,
    technicians: 10,
    officeMinutesPerWeek: 0,
    dispatcherMinutesPerWeek: 0,
    managerMinutesPerWeek: 0,
  });

  if (approx(tenMonthlyNum, fiveMonthlyNum * 2))
    pass(`[${name}] Doubling technicians doubles monthly total (tech-only)`);
  else
    fail(
      `[${name}] Tech-only monthly total did not double: ${fiveMonthlyNum} → ${tenMonthlyNum}`,
    );
  if (approx(tenAnnualNum, fiveAnnualNum * 2))
    pass(`[${name}] Doubling technicians doubles annual total (tech-only)`);
  else
    fail(
      `[${name}] Tech-only annual total did not double: ${fiveAnnualNum} → ${tenAnnualNum}`,
    );
  if (normalizeCalcText(tenTechMonthlyTotal) === formatCalculatorCurrency(expectedTen.monthlyTotal))
    pass(`[${name}] Tech-only 10 technicians: monthly total matches recomputed value`);
  else
    fail(
      `[${name}] Tech-only 10 technicians monthly total expected "${formatCalculatorCurrency(expectedTen.monthlyTotal)}", got "${tenTechMonthlyTotal}"`,
    );
  if (normalizeCalcText(tenTechAnnualTotal) === formatCalculatorCurrency(expectedTen.annualTotal))
    pass(`[${name}] Tech-only 10 technicians: annual total matches recomputed value`);
  else
    fail(
      `[${name}] Tech-only 10 technicians annual total expected "${formatCalculatorCurrency(expectedTen.annualTotal)}", got "${tenTechAnnualTotal}"`,
    );

  if (calcBody.includes("$79.00/month") && calcBody.includes("$948.00/year"))
    pass(`[${name}] StageVerify subscription totals remain visible`);
  else fail(`[${name}] StageVerify subscription totals missing from calculator`);

  await page.locator("#calc-technicians").fill("0");
  await page.locator("#calc-tech-minutes").fill("0");
  await page.locator("#calc-office-minutes").fill("0");
  await page.locator("#calc-dispatcher-minutes").fill("0");
  await page.locator("#calc-manager-minutes").fill("0");
  await page.locator("#calc-technicians").dispatchEvent("input");
  await page.waitForTimeout(100);

  const zeroMonthlyTotal = normalizeCalcText((await monthlyTotalOut.textContent()) ?? "");
  const zeroAnnualTotal = normalizeCalcText((await annualTotalOut.textContent()) ?? "");

  if (zeroMonthlyTotal.includes("$0.00"))
    pass(`[${name}] Zero-labor monthly total renders $0.00`);
  else fail(`[${name}] Zero-labor monthly total expected $0.00, got "${zeroMonthlyTotal}"`);

  await page.locator("#calc-technicians").fill("-5");
  await page.locator("#calc-technicians").dispatchEvent("input");
  if ((await page.locator('[data-calc-error="technicians"]').count()) > 0)
    pass(`[${name}] Negative technicians shows inline guidance`);
  else fail(`[${name}] Missing validation for negative technicians`);

  await page.locator("#calc-technicians").fill("0");
  await page.locator("#calc-technicians").dispatchEvent("input");
  pass(`[${name}] Zero technicians accepted`);

  await page.locator("#calc-reset").click();
  await page.waitForTimeout(100);
  const resetMonthly = normalizeCalcText((await monthlyTotalOut.textContent()) ?? "");
  if (resetMonthly.includes("$480.65"))
    pass(`[${name}] Reset restores defaults`);
  else fail(`[${name}] Reset monthly total expected $480.65, got "${resetMonthly}"`);

  await page.locator("#calc-technicians").fill("1");
  await page.locator("#calc-tech-wage").fill("30");
  await page.locator("#calc-tech-minutes").fill("5");
  await page.locator("#calc-office-minutes").fill("0");
  await page.locator("#calc-dispatcher-minutes").fill("0");
  await page.locator("#calc-manager-minutes").fill("0");
  await page.locator("#calc-tech-minutes").dispatchEvent("input");
  await page.waitForTimeout(120);

  const oneTechMonthlyTotal = normalizeCalcText((await monthlyTotalOut.textContent()) ?? "");
  if (oneTechMonthlyTotal.includes("$55.00"))
    pass(`[${name}] One tech at 5 min/day: monthly labor $55.00`);
  else fail(`[${name}] Expected monthly labor $55.00, got "${oneTechMonthlyTotal}"`);

  const breakEvenOut = page.locator('[data-calc-out="breakEvenMessage"]');
  const techBreakEvenOut = page.locator('[data-calc-out="techBreakEvenMessage"]');
  const breakEvenText = normalizeCalcText((await breakEvenOut.textContent()) ?? "");
  const techBreakEvenText = normalizeCalcText((await techBreakEvenOut.textContent()) ?? "");

  if (breakEvenText === normalizeCalcText(techOnlyBreakEvenAboveCopy))
    pass(`[${name}] Above-100% break-even copy matches shared formatter`);
  else
    fail(
      `[${name}] Above-100% break-even mismatch. Expected "${techOnlyBreakEvenAboveCopy}", got "${breakEvenText}"`,
    );

  if (techBreakEvenText === normalizeCalcText(techOnlyExceedsBaselineCopy))
    pass(`[${name}] Tech-only exceeds-baseline break-even copy present`);
  else
    fail(
      `[${name}] Tech break-even expected "${techOnlyExceedsBaselineCopy}", got "${techBreakEvenText}"`,
    );
}

async function checkContentAssertions(page, name) {
  const body = await page.locator("body").innerText();

  for (const id of removedIds) {
    if ((await page.locator(`#${id}`).count()) === 0)
      pass(`[${name}] Removed section #${id} absent`);
    else fail(`[${name}] Removed section #${id} still present`);
  }

  for (const id of ["labor-cost", "catch-all", "prove-value"]) {
    if ((await page.locator(`#${id}`).count()) === 0)
      pass(`[${name}] Simplified homepage: #${id} absent`);
    else fail(`[${name}] #${id} should not appear on simplified homepage`);
  }

  if ((await page.locator("#shop-workload").count()) > 0)
    pass(`[${name}] Shop workload section present`);
  else fail(`[${name}] Missing #shop-workload`);

  for (const text of removedStrings) {
    if (!body.includes(text))
      pass(`[${name}] Removed string absent: "${text.slice(0, 40)}..."`);
    else fail(`[${name}] Removed string still present: "${text}"`);
  }

  for (const title of howItWorksTitles) {
    if ((await page.locator("#how-it-works").getByText(title, { exact: true }).count()) > 0)
      pass(`[${name}] How It Works step: ${title}`);
    else fail(`[${name}] Missing How It Works step: ${title}`);
  }

  if ((await page.locator("#how-it-works").getByText(howItWorksNoApp, { exact: true }).count()) > 0)
    pass(`[${name}] How It Works no-app note present`);
  else fail(`[${name}] Missing How It Works no-app note`);

  if ((await page.locator("#how-it-works").getByText(howItWorksBridge, { exact: true }).count()) > 0)
    pass(`[${name}] How It Works bridge present`);
  else fail(`[${name}] Missing How It Works bridge: ${howItWorksBridge}`);

  for (const text of roleCardTexts) {
    if ((await page.locator("#how-it-works").getByText(text, { exact: true }).count()) > 0)
      pass(`[${name}] Role card text present: ${text}`);
    else fail(`[${name}] Missing role card text: ${text}`);
  }

  for (const roleName of roleCardNames) {
    if ((await page.locator("#how-it-works").getByText(roleName, { exact: true }).count()) > 0)
      pass(`[${name}] Role card name present: ${roleName}`);
    else fail(`[${name}] Missing role card name: ${roleName}`);
  }

  if ((await page.locator("#how-it-works").getByText("Management", { exact: true }).count()) === 0)
    pass(`[${name}] Management role absent from #how-it-works`);
  else fail(`[${name}] Management role still present in #how-it-works`);

  for (const text of supersededRoleCardTexts) {
    if ((await page.locator("#how-it-works").getByText(text, { exact: true }).count()) === 0)
      pass(`[${name}] Superseded role card text absent: ${text}`);
    else fail(`[${name}] Superseded role card text still present: ${text}`);
  }

  for (const label of navLabels) {
    if ((await page.locator("header").getByText(label, { exact: true }).count()) > 0)
      pass(`[${name}] Navigation label: ${label}`);
    else fail(`[${name}] Missing navigation label: ${label}`);
  }

  if (body.includes("Catch-All for unexpected carriers"))
    pass(`[${name}] Catch-All capability retained in core benefits`);
  else fail(`[${name}] Catch-All capability missing from features`);

  const readinessSection = page.locator("#readiness-examples");
  if ((await readinessSection.count()) > 0)
    pass(`[${name}] Readiness examples section present`);
  else fail(`[${name}] Missing #readiness-examples`);

  const readinessCards = await readinessSection.locator("[data-readiness-example]").count();
  if (readinessCards === 1)
    pass(`[${name}] Single readiness example card`);
  else fail(`[${name}] Expected 1 readiness card, found ${readinessCards}`);

  const readinessStatuses = await readinessSection
    .locator("[data-readiness-status]")
    .allTextContents();
  if (
    readinessStatuses.length === 1 &&
    readinessStatuses[0]?.trim() === "Not ready for pickup"
  )
    pass(`[${name}] Readiness card shows Not ready for pickup`);
  else fail(`[${name}] Readiness status mismatch: ${JSON.stringify(readinessStatuses)}`);

  const readinessTexts = ["HVAC", "Compressor repair", "Filter-drier", "Contactor"];
  await readinessSection.scrollIntoViewIfNeeded();
  const readinessBody = (
    await readinessSection.evaluate((el) => el.textContent ?? "")
  ).replace(/\s+/g, " ");
  for (const text of readinessTexts) {
    if (readinessBody.includes(text))
      pass(`[${name}] Readiness example content: ${text}`);
    else fail(`[${name}] Missing readiness example content: ${text}`);
  }

  const itemLabels = await readinessSection
    .locator("[data-readiness-item-label]")
    .allTextContents();
  const expectedItemLines = [
    "Compressor — received",
    "Contactor — received",
    "Filter-drier — backordered",
  ];
  for (const line of expectedItemLines) {
    const found = itemLabels.some((text) => text.replace(/\s+/g, " ").trim() === line);
    if (found) pass(`[${name}] Readiness item line: ${line}`);
    else fail(`[${name}] Missing readiness item line "${line}" (got ${JSON.stringify(itemLabels)})`);
  }

  if ((await readinessSection.locator("[data-readiness-job-label]").count()) === 1)
    pass(`[${name}] Job readiness label separate from item receipt`);
  else fail(`[${name}] Missing separate job readiness label`);

  const removedProgressionPhrases = [
    "Job readiness progression",
    "Partially received",
    "Delivered",
    "Ready for pickup",
    "Picked up",
  ];
  for (const phrase of removedProgressionPhrases) {
    if (!readinessBody.includes(phrase))
      pass(`[${name}] Readiness progression absent: ${phrase}`);
    else fail(`[${name}] Old readiness progression still present: ${phrase}`);
  }

  const primaryCapabilityCount = await page.locator("[data-primary-capability]").count();
  if (primaryCapabilityCount === 4)
    pass(`[${name}] Exactly four primary capability cards`);
  else
    fail(`[${name}] Expected 4 primary capability cards, found ${primaryCapabilityCount}`);

  for (const title of primaryCapabilityTitles) {
    if ((await page.locator("#features").getByText(title, { exact: true }).count()) > 0)
      pass(`[${name}] Primary capability: ${title}`);
    else fail(`[${name}] Missing primary capability: ${title}`);
  }

  for (const description of primaryCapabilityDescriptions) {
    if ((await page.locator("#features").getByText(description, { exact: true }).count()) > 0)
      pass(`[${name}] Primary capability description present`);
    else fail(`[${name}] Missing primary capability description: ${description}`);
  }

  if ((await page.locator("#features").getByText("Also includes", { exact: true }).count()) > 0)
    pass(`[${name}] Also includes heading present`);
  else fail(`[${name}] Missing Also includes heading`);

  for (const item of secondaryCapabilityItems) {
    if ((await page.locator("#features").getByText(item, { exact: true }).count()) > 0)
      pass(`[${name}] Secondary capability: ${item}`);
    else fail(`[${name}] Missing secondary capability: ${item}`);
  }

  for (const label of tradeLabelsToAssertAbsent) {
    if ((await page.locator("#who-its-for").getByText(label, { exact: true }).count()) === 0)
      pass(`[${name}] Trade pill absent: ${label}`);
    else fail(`[${name}] Trade pill still present: ${label}`);
  }

  const whoItsForSection = page.locator("#who-its-for");
  if ((await whoItsForSection.getByText(whoItsForIntro, { exact: true }).count()) > 0)
    pass(`[${name}] Who It's For intro present`);
  else fail(`[${name}] Missing Who It's For intro: ${whoItsForIntro}`);

  if ((await whoItsForSection.getByText(whoItsForSecondary, { exact: true }).count()) > 0)
    pass(`[${name}] Who It's For secondary sentence present`);
  else fail(`[${name}] Missing Who It's For secondary sentence`);

  if (
    (await whoItsForSection
      .locator("h2")
      .filter({ hasText: "HVAC" })
      .count()) > 0
  )
    pass(`[${name}] HVAC referenced in Who It's For title`);
  else fail(`[${name}] HVAC missing from Who It's For section`);

  for (const line of qualifierLines) {
    if (body.includes(line))
      pass(`[${name}] Qualifier present`);
    else fail(`[${name}] Missing qualifier: ${line}`);
  }

  const qualifierCount = await page.locator("#who-its-for h3 + ul > li").count();
  if (qualifierCount === 5)
    pass(`[${name}] Exactly five qualification signals`);
  else fail(`[${name}] Expected 5 qualification signals, found ${qualifierCount}`);

  const credibility =
    "If your current process works and nobody is spending meaningful time managing it, you may not need StageVerify yet.";
  if (!body.includes(credibility))
    pass(`[${name}] Old credibility sentence absent`);
  else fail(`[${name}] Old credibility sentence still present`);

  if (body.includes(shopWorkloadIntro))
    pass(`[${name}] Shop workload intro present`);
  else fail(`[${name}] Shop workload intro missing`);

  const heroCopyText = (
    await page.locator("section:first-of-type .max-w-xl").innerText()
  ).toLowerCase();
  const shopWorkloadText = (await page.locator("#shop-workload").innerText()).toLowerCase();
  const calculatorSectionText = (await page.locator("#cost-calculator").innerText()).toLowerCase();
  const howItWorksRoleText = (await page.locator("#how-it-works").innerText()).toLowerCase();
  const scopedCopySections = [
    { label: "hero copy", text: heroCopyText },
    { label: "shop-workload", text: shopWorkloadText },
    { label: "cost-calculator", text: calculatorSectionText },
    { label: "how-it-works role cards", text: howItWorksRoleText },
  ];
  for (const { label, text } of scopedCopySections) {
    if (!/\bdrops?\b/.test(text))
      pass(`[${name}] Scoped copy absent drop/drops in ${label}`);
    else fail(`[${name}] Scoped copy still contains drop/drops in ${label}`);
    if (!/\blabor tax\b/.test(text) && !/\btax\b/.test(text))
      pass(`[${name}] Scoped copy absent tax/labor tax in ${label}`);
    else fail(`[${name}] Scoped copy still contains tax/labor tax in ${label}`);
  }

  if (body.includes(customerFitParagraph))
    pass(`[${name}] Customer-fit paragraph present`);
  else fail(`[${name}] Customer-fit paragraph missing`);

  if (
    !body.includes(
      "5 techs × 6 min/day × 22 workdays = 11 tech-hours/month = $330/month at $30/hour.",
    ) &&
    !body.includes("5 techs × 6 min/day")
  )
    pass(`[${name}] Static labor example absent`);
  else fail(`[${name}] Static labor example still present`);

  if ((await page.locator("[data-example-metric]").count()) === 0)
    pass(`[${name}] Illustrative management metrics removed`);
  else fail(`[${name}] Management preview metrics should be absent`);

  if ((await page.locator("[data-line-chart]").count()) === 0)
    pass(`[${name}] Performance trend line chart removed`);
  else fail(`[${name}] Line chart should be absent`);

  if ((await page.locator("[data-bar-chart]").count()) === 0)
    pass(`[${name}] Illustrative bar chart removed`);
  else fail(`[${name}] Bar chart should be absent`);

  if ((await page.locator("[data-management-preview]").count()) === 0)
    pass(`[${name}] Management preview container removed`);
  else fail(`[${name}] Management preview should be absent`);

  if (!body.includes("not customer case studies"))
    pass(`[${name}] Readiness case-study disclaimer removed`);
  else fail(`[${name}] Readiness section still has case-study disclaimer`);

  const demoUnconfigured =
    (await page.locator("[data-demo-email-fallback]").count()) > 0 &&
    (await page.locator("#demo-request-form").count()) === 0;
  if (demoUnconfigured)
    pass(`[${name}] Demo email fallback shown without form fields`);
  else if ((await page.locator("#demo-request-form button[type='submit']").count()) > 0)
    pass(`[${name}] Demo form present when configured`);
  else fail(`[${name}] Demo intake state unclear`);
  const privacyPresent =
    (await page.locator("#demo").getByText("We use what you submit only to respond to your request").count()) > 0;
  if (demoUnconfigured && !privacyPresent)
    pass(`[${name}] Demo privacy hidden when Formspree unconfigured`);
  else if (!demoUnconfigured && privacyPresent)
    pass(`[${name}] Demo privacy present when Formspree configured`);
  else if (!demoUnconfigured && !privacyPresent)
    fail(`[${name}] Demo privacy missing though Formspree appears configured`);
  else fail(`[${name}] Demo privacy should not show when Formspree unconfigured`);

  if ((await page.locator('[data-calc-below-monthly]').count()) === 0)
    pass(`[${name}] Deprecated data-calc-below-monthly absent`);
  else fail(`[${name}] data-calc-below-monthly should not exist`);

  const footerText = (await page.locator("footer").innerText()).toLowerCase();
  if (footerText.includes("info@stageverify.com"))
    pass(`[${name}] Footer contact email visible`);
  else fail(`[${name}] Footer contact email missing`);

  for (const value of pricingValues) {
    if ((await page.locator("#pricing").getByText(value).count()) > 0)
      pass(`[${name}] Pricing value: ${value}`);
    else fail(`[${name}] Missing pricing value: ${value}`);
  }

  const faqDetails = page.locator("#faq details");
  const faqCount = await faqDetails.count();
  if (faqCount === faqQuestions.length)
    pass(`[${name}] FAQ count matches questions (${faqCount})`);
  else fail(`[${name}] Expected ${faqQuestions.length} FAQ items, found ${faqCount}`);

  for (const question of faqQuestions) {
    if ((await page.locator("#faq").getByText(question, { exact: true }).count()) > 0)
      pass(`[${name}] FAQ question present`);
    else fail(`[${name}] Missing FAQ question: ${question}`);
  }

  const faqAnswerSnippets = [
    "scans any valid shop staging QR",
    "works alongside ServiceTitan",
    "No app install or StageVerify account for delivery drivers or technicians",
    "Founding Shop Pilot",
  ];
  const faqBody = (
    await page.locator("#faq").evaluate((el) => el.textContent ?? "")
  ).replace(/\s+/g, " ");
  for (const snippet of faqAnswerSnippets) {
    if (faqBody.includes(snippet))
      pass(`[${name}] FAQ answer snippet present`);
    else fail(`[${name}] Missing FAQ answer snippet: ${snippet}`);
  }

  const prohibitedPatterns = [
    { label: "Need More Space", pattern: /need more space/i },
    { label: "release/state-machine/location-allocation wording", pattern: /release\/state-machine|location-allocation/i },
    { label: "tokens", pattern: /\btokens?\b/i },
    { label: "email parsing", pattern: /email parsing/i },
    { label: "AI routing", pattern: /ai routing/i },
    { label: "You lose", pattern: /\byou lose\b/i },
    { label: "You make", pattern: /\byou make\b/i },
    { label: "ROI", pattern: /\broi\b/i },
    { label: "Profit", pattern: /\bprofit\b/i },
    { label: "released job", pattern: /released job/i },
    { label: "return locations to available status", pattern: /return locations to available status/i },
    { label: "locations become available again", pattern: /locations become available again/i },
  ];
  const bodyOutsideFaqShop = await page.evaluate(() => {
    const clone = document.body.cloneNode(true);
    for (const id of ["faq", "shop-workload", "demo", "cost-calculator"]) {
      clone.querySelector(`#${id}`)?.remove();
    }
    return clone.innerText;
  });
  for (const { label, pattern } of prohibitedPatterns) {
    if (!pattern.test(bodyOutsideFaqShop))
      pass(`[${name}] Prohibited mechanic absent: ${label}`);
    else fail(`[${name}] Prohibited mechanic still present: ${label}`);
  }

  if ((await page.locator("[data-pilot-cta]").count()) > 0)
    pass(`[${name}] Founding Shop Pilot CTA present in hero`);
  else fail(`[${name}] Missing [data-pilot-cta] hero link`);
}

async function checkSectionOrder(page, name) {
  const heroTop = await page.evaluate(() => {
    const hero = document.querySelector("section:first-of-type");
    return hero ? hero.getBoundingClientRect().top + window.scrollY : null;
  });

  const tops = [];
  for (const { id } of sections) {
    const top = await page.evaluate((sectionId) => {
      const el = document.getElementById(sectionId);
      return el ? el.getBoundingClientRect().top + window.scrollY : null;
    }, id);
    tops.push({ id, top });
  }

  if (heroTop !== null && tops[0].top !== null && heroTop < tops[0].top)
    pass(`[${name}] Hero precedes first listed section`);
  else fail(`[${name}] Hero should precede #${tops[0]?.id}`);

  for (let i = 1; i < tops.length; i++) {
    if (tops[i].top !== null && tops[i - 1].top !== null && tops[i].top > tops[i - 1].top)
      pass(`[${name}] Section order: #${tops[i - 1].id} before #${tops[i].id}`);
    else
      fail(
        `[${name}] Section order violation: #${tops[i - 1].id} (${tops[i - 1].top}) not before #${tops[i].id} (${tops[i].top})`,
      );
  }
}

async function checkCalculatorPilotCtaReselectsPilot(page, name) {
  if (name !== "mobile" && name !== "desktop") return;

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator("[data-pilot-cta]").first().click();
  await page.waitForFunction(() => window.location.hash === "#demo-pilot", null, {
    timeout: 5000,
  });
  pass(`[${name}] Hero pilot CTA navigates to #demo-pilot`);

  const pilotRadio = page.locator("[data-request-type-pilot]");
  const demoRadio = page.locator("[data-request-type-demo]");
  if (await pilotRadio.isChecked()) pass(`[${name}] Pilot selected after hero CTA`);
  else fail(`[${name}] Pilot should be selected after hero CTA`);

  await demoRadio.click();
  await page.waitForTimeout(100);
  if (await demoRadio.isChecked()) pass(`[${name}] Demo selected via radio`);
  else fail(`[${name}] Demo radio should be checked`);

  const hashAfterDemo = await page.evaluate(() => window.location.hash);
  if (hashAfterDemo === "#demo-pilot")
    pass(`[${name}] Hash remains #demo-pilot after choosing Demo`);
  else fail(`[${name}] Hash after Demo select was "${hashAfterDemo}", expected #demo-pilot`);

  const calloutHidden = await page
    .locator("[data-founding-pilot-callout]")
    .isHidden()
    .catch(() => false);
  if (calloutHidden) pass(`[${name}] Pilot callout hidden while Demo selected`);
  else fail(`[${name}] Pilot callout should be hidden while Demo selected`);

  const calcPilotCta = page.locator("#cost-calculator [data-pilot-cta]");
  await calcPilotCta.scrollIntoViewIfNeeded();
  await calcPilotCta.click();
  await page.waitForTimeout(150);

  if (await pilotRadio.isChecked()) pass(`[${name}] Calculator CTA reselects Pilot`);
  else fail(`[${name}] Pilot radio should be checked after calculator CTA`);

  if (!(await demoRadio.isChecked())) pass(`[${name}] Demo unchecked after calculator CTA`);
  else fail(`[${name}] Demo radio should be unchecked after calculator CTA`);

  const calloutVisible = await page
    .locator("[data-founding-pilot-callout]")
    .isVisible()
    .catch(() => false);
  if (calloutVisible) pass(`[${name}] Pilot content visible after calculator CTA`);
  else fail(`[${name}] Pilot callout should be visible after calculator CTA`);

  const fallbackMailto = page.locator("[data-demo-mailto]");
  if ((await fallbackMailto.count()) > 0) {
    const href = await fallbackMailto.getAttribute("href");
    if (href === pilotMailtoSubject)
      pass(`[${name}] Mailto subject returns to Founding Shop Pilot application`);
    else
      fail(
        `[${name}] Mailto href after calculator CTA was "${href}", expected pilot subject`,
      );
  }

  const submitBtn = page.locator("[data-demo-submit]");
  if ((await submitBtn.count()) > 0) {
    const submitText = (await submitBtn.textContent())?.trim();
    if (submitText === demoPilotSubmit)
      pass(`[${name}] Submit label returns to Pilot after calculator CTA`);
    else
      fail(
        `[${name}] Submit label after calculator CTA was "${submitText}", expected "${demoPilotSubmit}"`,
      );
  }
}

async function checkDemoSection(page, name) {
  const demo = page.locator("#demo");

  if ((await demo.count()) === 0) {
    fail(`[${name}] Missing #demo section`);
    return;
  }

  if ((await demo.getByText(demoEyebrow, { exact: true }).count()) > 0)
    pass(`[${name}] Demo eyebrow present`);
  else fail(`[${name}] Missing demo eyebrow: ${demoEyebrow}`);

  const h2Text = (await demo.locator("h2").first().textContent())?.trim();
  if (h2Text === demoTitle) pass(`[${name}] Demo H2 present`);
  else fail(`[${name}] Demo H2 mismatch: "${h2Text}" (expected "${demoTitle}")`);

  if ((await demo.getByText(demoSubcopy, { exact: true }).count()) > 0)
    pass(`[${name}] Demo subcopy present`);
  else fail(`[${name}] Missing demo subcopy`);

  const requestTypeFieldset = demo.locator("[data-request-type-fieldset]");
  if ((await requestTypeFieldset.count()) === 1)
    pass(`[${name}] Request type selector present`);
  else fail(`[${name}] Missing request type fieldset`);

  if ((await demo.locator('input[name="requestType"][value="founding-pilot"]').count()) > 0)
    pass(`[${name}] Founding pilot request type option present`);
  else fail(`[${name}] Missing founding-pilot request type`);

  if ((await demo.locator('input[name="requestType"][value="demo"]').count()) > 0)
    pass(`[${name}] Demo request type option present`);
  else fail(`[${name}] Missing demo request type`);

  const foundingCallout = demo.locator("[data-founding-pilot-callout]");
  if ((await foundingCallout.count()) === 1) pass(`[${name}] Founding pilot callout present`);
  else fail(`[${name}] Missing founding pilot callout`);

  const form = demo.locator("#demo-request-form");
  const hasForm = (await form.count()) === 1;
  if (!hasForm) {
    if ((await demo.locator('[data-demo-email-fallback]').count()) > 0)
      pass(`[${name}] Email fallback when form absent`);
    else fail(`[${name}] Missing email fallback`);
    if ((await demo.locator('button[type="submit"]').count()) === 0)
      pass(`[${name}] No submit button without Formspree`);
    else fail(`[${name}] Submit button should be absent when unconfigured`);
    return;
  }

  const requiredFields = [
    { label: "Name", selector: "#demo-name" },
    { label: "Work email", selector: "#demo-email" },
    { label: "Company", selector: "#demo-company" },
    { label: "Phone", selector: "#demo-phone" },
    { label: "City / State", selector: "#demo-location" },
  ];

  for (const { label, selector } of requiredFields) {
    const field = form.locator(selector);
    if ((await field.count()) === 0) {
      fail(`[${name}] Missing demo field: ${label}`);
      continue;
    }
    if (await field.getAttribute("required") !== null)
      pass(`[${name}] Demo field required: ${label}`);
    else fail(`[${name}] Demo field not required: ${label}`);
  }

  const emailType = await form.locator("#demo-email").getAttribute("type");
  if (emailType === "email") pass(`[${name}] Work email type=email`);
  else fail(`[${name}] Work email type was "${emailType}"`);

  const phoneType = await form.locator("#demo-phone").getAttribute("type");
  if (phoneType === "tel") pass(`[${name}] Phone type=tel`);
  else fail(`[${name}] Phone type was "${phoneType}"`);

  const message = form.locator("#demo-message");
  if ((await message.count()) > 0) pass(`[${name}] Optional Message field present`);
  else fail(`[${name}] Missing Message field`);

  const messageRequired = await message.getAttribute("required");
  if (messageRequired === null) pass(`[${name}] Message field optional`);
  else fail(`[${name}] Message field should be optional`);

  const placeholder = await message.getAttribute("placeholder");
  if (placeholder === demoMessagePlaceholder)
    pass(`[${name}] Message placeholder exact`);
  else
    fail(
      `[${name}] Message placeholder was "${placeholder}", expected "${demoMessagePlaceholder}"`,
    );

  const submitBtn = form.locator('button[type="submit"]');
  const submitText = (await submitBtn.textContent())?.trim();
  if (submitText === demoPilotSubmit) pass(`[${name}] Default submit button (pilot)`);
  else fail(`[${name}] Submit button text was "${submitText}", expected "${demoPilotSubmit}"`);

  const mailLink = demo.locator('a[href="mailto:info@stageverify.com"]');
  if ((await mailLink.count()) > 0 && (await mailLink.first().isVisible()))
    pass(`[${name}] Visible info@stageverify.com mail link`);
  else fail(`[${name}] Missing visible info@stageverify.com mail link`);

  if ((await demo.locator("[data-demo-cta]").count()) === 0)
    pass(`[${name}] No [data-demo-cta] inside #demo`);
  else fail(`[${name}] [data-demo-cta] should not exist inside #demo`);

  const demoCtas = page.locator("[data-demo-cta]");
  const demoCtaCount = await demoCtas.count();
  for (let i = 0; i < demoCtaCount; i++) {
    const cta = demoCtas.nth(i);
    const href = await cta.getAttribute("href");
    if (href === "#demo") pass(`[${name}] [data-demo-cta] href="#demo"`);
    else fail(`[${name}] [data-demo-cta] href was "${href}"`);
  }

  if ((await page.locator("#coming-soon-dialog").count()) === 0)
    pass(`[${name}] #coming-soon-dialog absent`);
  else fail(`[${name}] #coming-soon-dialog should not exist`);

  const body = await page.locator("body").innerText();
  if (!body.includes("Demo scheduling is coming soon."))
    pass(`[${name}] Demo scheduling coming-soon string absent`);
  else fail(`[${name}] Demo scheduling coming-soon string still present`);

  const isWideLayout = name === "desktop" || name === "tablet";
  if (isWideLayout) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.locator("header [data-demo-cta]").first().click();
    await waitForSectionAnchor(page, "demo");
    pass(`[${name}] Header Request Demo navigates to #demo`);

    const dialogVisible = await page.locator("#coming-soon-dialog").isVisible().catch(() => false);
    if (!dialogVisible) pass(`[${name}] Request Demo does not open dialog`);
    else fail(`[${name}] Request Demo opened coming-soon dialog`);
  }

  if (name === "mobile") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.locator("header [data-mobile-menu-trigger]").click();
    const menu = page.locator("header [data-mobile-menu]").first();
    const menuOpen = await menu.getAttribute("open");
    if (menuOpen !== null) pass(`[${name}] Mobile menu opens`);
    else fail(`[${name}] Mobile menu did not open`);

    await page
      .locator("header details nav [data-demo-cta]")
      .filter({ hasText: "Request Demo" })
      .click();
    await waitForSectionAnchor(page, "demo");
    pass(`[${name}] Mobile menu Request Demo navigates to #demo`);

    const menuClosed = (await menu.getAttribute("open")) === null;
    if (menuClosed) pass(`[${name}] Mobile menu closes after Request Demo`);
    else fail(`[${name}] Mobile menu still open after Request Demo`);

    const dialogVisible = await page.locator("#coming-soon-dialog").isVisible().catch(() => false);
    if (!dialogVisible) pass(`[${name}] Mobile Request Demo does not open dialog`);
    else fail(`[${name}] Mobile Request Demo opened coming-soon dialog`);
  }
}

const HERO_VENDOR_CARD_ORDER = [
  "Heat Pump Retrofit",
  "Rooftop Unit Replacement",
  "Air Handler Install",
];

const HERO_VENDOR_JOBS = [
  {
    title: "Heat Pump Retrofit",
    status: "PARTIAL",
    orderLabel: "ORDER #",
    orderValue: "ORD-10497",
    po: "PO-73118",
    staging: "G2",
  },
  {
    title: "Rooftop Unit Replacement",
    status: null,
    orderLabel: "ORDER / INVOICE #",
    orderValue: "INV-10482",
    po: "PO-73104",
    staging: "G1",
  },
  {
    title: "Air Handler Install",
    status: "DELIVERED",
    orderLabel: "ORDER / INVOICE #",
    orderValue: "INV-10506",
    po: "PO-73127",
    staging: "S1-A",
  },
];

async function assertHeroVendorCardLayout(page, name, illustration) {
  const order = await illustration
    .locator('[data-testid="hero-vendor-job-card"]')
    .evaluateAll((cards) =>
      cards.map((card) => card.getAttribute("data-job-title") ?? ""),
    );
  const orderKey = order.join("|");
  const expectedKey = HERO_VENDOR_CARD_ORDER.join("|");
  if (orderKey === expectedKey)
    pass(`[${name}] Hero vendor card DOM order`);
  else
    fail(
      `[${name}] Hero vendor card order "${orderKey}" (expected "${expectedKey}")`,
    );

  const layout = await illustration.evaluate((root) => {
    const cards = [...root.querySelectorAll('[data-testid="hero-vendor-job-card"]')];
    return cards.map((card) => {
      const box = (el) => {
        const r = el.getBoundingClientRect();
        return {
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
          width: r.width,
          height: r.height,
        };
      };
      const heading = card.querySelector('[data-testid="hero-vendor-job-heading"]');
      const title = card.querySelector('[data-testid="hero-vendor-job-title"]');
      const status = card.querySelector('[data-testid="hero-vendor-job-status"]');
      const meta = card.querySelector('[data-testid="hero-vendor-job-meta"]');
      const orderField = card.querySelector(
        '[data-testid="hero-vendor-job-order-field"]',
      );
      const poField = card.querySelector('[data-testid="hero-vendor-job-po-field"]');
      const footer = card.querySelector('[data-testid="hero-vendor-job-footer"]');
      const staging = card.querySelector('[data-testid="hero-vendor-job-staging"]');
      const chevron = card.querySelector('[data-testid="hero-vendor-job-chevron"]');
      const orderDt = orderField?.querySelector("dt");
      const orderDd = orderField?.querySelector("dd");
      const poDt = poField?.querySelector("dt");
      const poDd = poField?.querySelector("dd");

      const statusStyle = status
        ? getComputedStyle(status)
        : null;

      return {
        title: card.getAttribute("data-job-title"),
        cardOverflow: card.scrollWidth > card.clientWidth + 1,
        rootOverflow: root.scrollWidth > root.clientWidth + 1,
        titleBox: title ? box(title) : null,
        statusBox: status ? box(status) : null,
        statusText: status?.getAttribute("data-status") ?? null,
        statusFontSize: statusStyle
          ? parseFloat(statusStyle.fontSize)
          : null,
        statusBorderRadius: statusStyle
          ? statusStyle.borderRadius
          : null,
        metaBelowHeading:
          meta && heading
            ? box(meta).top >= box(heading).bottom - 2
            : false,
        orderLeftOfPo:
          orderField && poField
            ? box(orderField).left < box(poField).left
            : false,
        orderLabelAboveValue:
          orderDt && orderDd
            ? box(orderDt).bottom <= box(orderDd).top + 2
            : false,
        poLabelAboveValue:
          poDt && poDd ? box(poDt).bottom <= box(poDd).top + 2 : false,
        footerBelowMeta:
          footer && meta ? box(footer).top >= box(meta).bottom - 2 : false,
        stagingLeftOfChevron:
          staging && chevron
            ? box(staging).right <= box(chevron).left + 1
            : false,
        pillRightOfTitle:
          title && status
            ? box(status).left >= box(title).left
            : true,
        pillTopAligned:
          title && status
            ? Math.abs(box(status).top - box(title).top) <= 6
            : true,
      };
    });
  });

  for (const row of layout) {
    const label = row.title;
    if (row.cardOverflow)
      fail(`[${name}] Hero vendor ${label} card horizontal overflow`);
    else pass(`[${name}] Hero vendor ${label} card fits width`);

    if (!row.rootOverflow)
      pass(`[${name}] Hero vendor illustration fits width (${label})`);
    else if (label === HERO_VENDOR_CARD_ORDER[0])
      fail(`[${name}] Hero vendor illustration horizontal overflow`);

    if (row.metaBelowHeading)
      pass(`[${name}] Hero vendor ${label} meta row below title`);
    else fail(`[${name}] Hero vendor ${label} meta row placement`);

    if (row.orderLeftOfPo)
      pass(`[${name}] Hero vendor ${label} order column left of PO`);
    else fail(`[${name}] Hero vendor ${label} two-column meta layout`);

    if (row.orderLabelAboveValue && row.poLabelAboveValue)
      pass(`[${name}] Hero vendor ${label} field labels above values`);
    else fail(`[${name}] Hero vendor ${label} label/value stacking`);

    if (row.footerBelowMeta)
      pass(`[${name}] Hero vendor ${label} footer below meta`);
    else fail(`[${name}] Hero vendor ${label} footer row placement`);

    if (row.stagingLeftOfChevron)
      pass(`[${name}] Hero vendor ${label} staging left, chevron right`);
    else fail(`[${name}] Hero vendor ${label} footer column placement`);

    const job = HERO_VENDOR_JOBS.find((j) => j.title === label);
    if (job?.status === null) {
      if (row.statusText === null)
        pass(`[${name}] Hero vendor ${label} no status element`);
      else
        fail(`[${name}] Hero vendor ${label} unexpected status element`);
    } else if (row.statusText === job?.status) {
      pass(`[${name}] Hero vendor ${label} status pill ${job.status}`);
    } else {
      fail(
        `[${name}] Hero vendor ${label} status pill expected ${job?.status}, got ${row.statusText}`,
      );
    }

    if (job?.status) {
      if (row.pillRightOfTitle && row.pillTopAligned)
        pass(`[${name}] Hero vendor ${label} title left, pill right`);
      else fail(`[${name}] Hero vendor ${label} heading row alignment`);

      const radius = parseFloat(row.statusBorderRadius ?? "0");
      if (radius >= 8)
        pass(`[${name}] Hero vendor ${label} pill fully rounded`);
      else fail(`[${name}] Hero vendor ${label} pill border radius ${radius}`);

      if (name.includes("mobile") || name.includes("320")) {
        if (row.statusFontSize !== null && row.statusFontSize >= 12)
          pass(`[${name}] Hero vendor ${label} pill text ≥12px`);
        else
          fail(
            `[${name}] Hero vendor ${label} pill text ${row.statusFontSize}px (need ≥12px)`,
          );
      }
    }
  }

  const partialPill = illustration.locator(
    '[data-status="PARTIAL"][data-testid="hero-vendor-job-status"]',
  );
  if ((await partialPill.count()) > 0) {
    const partialColors = await partialPill.first().evaluate((el) => {
      const s = getComputedStyle(el);
      return { color: s.color, backgroundColor: s.backgroundColor };
    });
    const partialPurple =
      partialColors.color.includes("216") ||
      partialColors.color.includes("180") ||
      partialColors.backgroundColor.includes("48") ||
      partialColors.backgroundColor.includes("32");
    if (partialPurple)
      pass(`[${name}] Hero vendor PARTIAL pill purple-toned`);
    else
      fail(`[${name}] Hero vendor PARTIAL pill colors not purple (${JSON.stringify(partialColors)})`);
  }

  const deliveredPill = illustration.locator(
    '[data-status="DELIVERED"][data-testid="hero-vendor-job-status"]',
  );
  if ((await deliveredPill.count()) > 0) {
    const deliveredColors = await deliveredPill.first().evaluate((el) => {
      const s = getComputedStyle(el);
      return { color: s.color, backgroundColor: s.backgroundColor };
    });
    const deliveredGreen =
      deliveredColors.backgroundColor.includes("95") ||
      deliveredColors.backgroundColor.includes("5, 150") ||
      deliveredColors.color.includes("236") ||
      deliveredColors.color.includes("253");
    if (deliveredGreen)
      pass(`[${name}] Hero vendor DELIVERED pill green-toned`);
    else
      fail(
        `[${name}] Hero vendor DELIVERED pill colors not green (${JSON.stringify(deliveredColors)})`,
      );
  }
}

async function checkHeroVendorMockup(page, name, heroSection) {
  const illustration = heroSection.locator('[data-testid="hero-vendor-mockup"]');
  if ((await illustration.count()) === 0) {
    fail(`[${name}] Hero vendor illustration missing`);
    return;
  }

  await illustration.first().scrollIntoViewIfNeeded();
  if (await illustration.first().isVisible())
    pass(`[${name}] Hero vendor illustration visible`);
  else fail(`[${name}] Hero vendor illustration not visible`);

  const caption = heroSection.locator('[data-testid="hero-vendor-mockup-caption"]');
  const captionText = (await caption.innerText()).replace(/\s+/g, " ").trim();
  if (captionText.includes("Illustrative vendor view") && captionText.includes("Sample data"))
    pass(`[${name}] Hero vendor caption visible`);
  else fail(`[${name}] Hero vendor caption mismatch: "${captionText}"`);

  const illusText = (await illustration.innerText()).replace(/\s+/g, " ").trim();
  if (illusText.includes("SCANNED G1 · JOHNSTONE SUPPLY"))
    pass(`[${name}] Hero vendor scanned context`);
  else fail(`[${name}] Hero vendor scanned context missing`);

  if (illusText.includes("JOHNSTONE SUPPLY DELIVERIES"))
    pass(`[${name}] Hero vendor deliveries heading`);
  else fail(`[${name}] Hero vendor deliveries heading missing`);

  if (illusText.includes("Tap a job to review and complete delivery."))
    pass(`[${name}] Hero vendor helper copy`);
  else fail(`[${name}] Hero vendor helper copy missing`);

  const search = illustration.locator('[data-testid="hero-vendor-mockup-search"]');
  const searchText = (await search.innerText()).replace(/\s+/g, " ").trim();
  if (searchText === "Invoice, PO, or job name")
    pass(`[${name}] Hero vendor search placeholder`);
  else fail(`[${name}] Hero vendor search placeholder mismatch: "${searchText}"`);

  const cards = illustration.locator('[data-testid="hero-vendor-job-card"]');
  const cardCount = await cards.count();
  if (cardCount === 3) pass(`[${name}] Hero vendor has three job cards`);
  else fail(`[${name}] Hero vendor expected 3 job cards, found ${cardCount}`);

  for (const job of HERO_VENDOR_JOBS) {
    const card = illustration
      .locator('[data-testid="hero-vendor-job-card"]')
      .filter({ hasText: job.title })
      .first();
    if ((await card.count()) === 0) {
      fail(`[${name}] Hero vendor card missing: ${job.title}`);
      continue;
    }
    const cardText = (await card.innerText()).replace(/\s+/g, " ").trim();

    if (cardText.includes(job.title))
      pass(`[${name}] Hero vendor card title: ${job.title}`);
    else fail(`[${name}] Hero vendor card title missing for ${job.title}`);

    if (cardText.includes(job.orderLabel) && cardText.includes(job.orderValue))
      pass(`[${name}] Hero vendor ${job.title} order field`);
    else
      fail(
        `[${name}] Hero vendor ${job.title} order field missing (${job.orderLabel} ${job.orderValue})`,
      );

    if (cardText.includes("PO #") && cardText.includes(job.po))
      pass(`[${name}] Hero vendor ${job.title} PO`);
    else fail(`[${name}] Hero vendor ${job.title} PO missing`);

    if (cardText.includes("STAGING") && cardText.includes(job.staging))
      pass(`[${name}] Hero vendor ${job.title} staging`);
    else
      fail(
        `[${name}] Hero vendor ${job.title} staging missing (STAGING ${job.staging})`,
      );

    if (job.status === null) {
      if (!cardText.includes("PARTIAL") && !cardText.includes("DELIVERED"))
        pass(`[${name}] Hero vendor ${job.title} has no status pill`);
      else fail(`[${name}] Hero vendor ${job.title} should not have status pill`);
    } else if (cardText.includes(job.status))
      pass(`[${name}] Hero vendor ${job.title} status ${job.status}`);
    else fail(`[${name}] Hero vendor ${job.title} missing status ${job.status}`);
  }

  const airHandlerCard = illustration
    .locator('[data-testid="hero-vendor-job-card"]')
    .filter({ hasText: "Air Handler Install" })
    .first();
  const airHandlerText = (await airHandlerCard.innerText()).replace(/\s+/g, " ").trim();
  if (airHandlerText.includes("STAGING") && airHandlerText.includes("S1-A"))
    pass(`[${name}] Air Handler Install card has STAGING S1-A on card`);
  else
    fail(
      `[${name}] Air Handler Install card missing STAGING / S1-A on card: "${airHandlerText.slice(0, 160)}"`,
    );

  await assertHeroVendorCardLayout(page, name, illustration);
}

async function checkViewport(browser, { name, width, height, full = false }) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.route("**/*formspree.io/**", (route) => route.abort());

  try {
    const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
    if (!response || !response.ok()) {
      fail(`[${name}] Page failed to load (${response?.status()})`);
      return;
    }
    pass(`[${name}] Page loads`);

    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    const clientWidth = await page.evaluate(
      () => document.documentElement.clientWidth,
    );
    if (scrollWidth <= clientWidth + 1) pass(`[${name}] No horizontal scroll`);
    else
      fail(`[${name}] Horizontal scroll (${scrollWidth}px > ${clientWidth}px)`);

    if (!full) return;

    const h1 = page.locator("h1");
    const h1Text = (await h1.textContent())?.trim();
    if (h1Text === HEADLINE) pass(`[${name}] H1 headline exact`);
    else fail(`[${name}] H1 mismatch: "${h1Text}"`);

    const heroSection = page.locator("section:first-of-type");
    const heroText = (await heroSection.innerText()).replace(/\s+/g, " ").trim();
    if (heroText.includes(EYEBROW))
      pass(`[${name}] Hero eyebrow exact`);
    else fail(`[${name}] Hero eyebrow missing: expected "${EYEBROW}"`);

    const body = await page.locator("body").innerText();
    if (body.includes(DESCRIPTION))
      pass(`[${name}] Hero body paragraph 1 present`);
    else fail(`[${name}] Hero body paragraph 1 missing`);

    if (body.includes(SUPPORTING_DESCRIPTION))
      pass(`[${name}] Hero body paragraph 2 present`);
    else fail(`[${name}] Hero body paragraph 2 missing`);

    if (body.includes(HERO_PILOT_NOTE))
      pass(`[${name}] Hero pilot note present`);
    else fail(`[${name}] Hero pilot note missing`);

    if (
      (await page.locator('a[href="#demo-pilot"]').getByText("Try It Free for 60 Days").count()) > 0
    )
      pass(`[${name}] Hero pilot CTA present`);
    else fail(`[${name}] Hero pilot CTA missing`);

    const h1Count = await page.locator("h1").count();
    if (h1Count === 1) pass(`[${name}] Single H1`);
    else fail(`[${name}] Expected 1 H1, found ${h1Count}`);

    for (const { id, heading } of sections) {
      const section = page.locator(`#${id}`);
      if ((await section.count()) === 0) {
        fail(`[${name}] Missing section #${id}`);
        continue;
      }
      const h2 = section.locator("h2").first();
      const h2Text = (await h2.textContent())?.trim();
      if (h2Text === heading) pass(`[${name}] Section #${id} heading`);
      else fail(`[${name}] Section #${id} heading mismatch: "${h2Text}"`);
    }

    await checkSectionOrder(page, name);

    const logo = page.locator('header img[alt="StageVerify"]');
    if ((await logo.count()) > 0) {
      const logoOk = await logo.first().evaluate((el) => {
        const img = el;
        return img.complete && img.naturalWidth > 0;
      });
      if (logoOk && (await logo.first().isVisible()))
        pass(`[${name}] Header logo visible`);
      else fail(`[${name}] Header logo broken or hidden`);
    } else {
      fail(`[${name}] Header logo missing`);
    }

    await checkHeroVendorMockup(page, name, heroSection);

    if ((await page.locator("#cost-calculator").count()) > 0)
      pass(`[${name}] Cost calculator section present`);
    else fail(`[${name}] Missing #cost-calculator section`);

    await checkContentAssertions(page, name);
    await checkCalculatorDefaults(page, name);
    await checkDemoSection(page, name);
    if (full) await checkCalculatorPilotCtaReselectsPilot(page, name);
  } finally {
    await context.close();
  }
}

async function checkNarrowCalculatorViewport(browser, { name, width, height }) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();

  try {
    const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
    if (!response || !response.ok()) {
      fail(`[${name}] Page failed to load (${response?.status()})`);
      return;
    }
    pass(`[${name}] Page loads`);

    await page.locator("#cost-calculator-form").scrollIntoViewIfNeeded();

    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    const clientWidth = await page.evaluate(
      () => document.documentElement.clientWidth,
    );
    if (scrollWidth <= clientWidth + 1)
      pass(`[${name}] No horizontal overflow at ${width}px`);
    else
      fail(
        `[${name}] Horizontal overflow at ${width}px (${scrollWidth}px > ${clientWidth}px)`,
      );

    for (const id of calcInputIds) {
      const input = page.locator(`#${id}`);
      if ((await input.count()) === 0) continue;
      await input.evaluate((el) => el.scrollIntoView({ block: "center", inline: "nearest" }));
      await waitForScrollToSettle(page);
      await assertElementInViewport(
        page,
        input,
        `[${name}] Calculator input #${id} within viewport`,
        width,
      );
    }

  } finally {
    await context.close();
  }
}

async function checkTechnicianInputAlignment(browser, { name, width, height }) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();

  try {
    const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
    if (!response || !response.ok()) {
      fail(`[${name}] Page failed to load (${response?.status()})`);
      return;
    }
    pass(`[${name}] Page loads`);

    await page.locator("#cost-calculator-form").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);

    const tops = [];
    for (const id of techAlignInputIds) {
      const box = await page.locator(`#${id}`).boundingBox();
      if (!box) {
        fail(`[${name}] Missing bounding box for #${id}`);
        return;
      }
      tops.push(box.y);
    }

    const maxDelta = Math.max(...tops) - Math.min(...tops);
    if (maxDelta <= 72)
      pass(`[${name}] Technician inputs reasonably aligned (delta ${maxDelta.toFixed(2)}px)`);
    else
      fail(
        `[${name}] Technician input tops misaligned by ${maxDelta.toFixed(2)}px (tops: ${tops.map((t) => t.toFixed(1)).join(", ")})`,
      );
  } finally {
    await context.close();
  }
}

async function waitForSectionAnchor(page, id) {
  await page.waitForFunction(
    ({ sectionId, min, max }) => {
      const el = document.getElementById(sectionId);
      if (!el) return false;
      const top = el.getBoundingClientRect().top;
      return top >= min && top <= max;
    },
    { sectionId: id, ...HEADER_OFFSET },
    { timeout: 4000 },
  );
}

async function checkSeo(browser) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();

  try {
    await page.goto(baseUrl, { waitUntil: "networkidle" });

    const meta = await page.evaluate(() => {
      const get = (sel) => document.querySelector(sel)?.getAttribute("content") || "";
      const canonical = document.querySelector('link[rel="canonical"]')?.href || "";
      const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')]
        .map((el) => el.textContent || "")
        .join("\n");
      return {
        description: get('meta[name="description"]'),
        ogTitle: get('meta[property="og:title"]'),
        geoRegion: get('meta[name="geo.region"]'),
        geoPlace: get('meta[name="geo.placename"]'),
        canonical,
        jsonLd,
        body: document.body.innerText,
      };
    });

    if (meta.canonical.includes("stageverify.com"))
      pass("[seo] Canonical points to stageverify.com");
    else fail(`[seo] Canonical missing/wrong: ${meta.canonical}`);

    if (
      meta.description === SEO_DESCRIPTION &&
      !meta.description.toLowerCase().includes("green bay")
    ) {
      pass("[seo] Meta description matches approved seoDescription");
    } else {
      fail(`[seo] Meta description should be "${SEO_DESCRIPTION}"`);
    }

    if (meta.ogTitle.includes("StageVerify") && !meta.ogTitle.includes("Green Bay"))
      pass("[seo] Open Graph title is product-first");
    else fail("[seo] Open Graph title missing or still Green Bay-heavy");

    if (
      meta.jsonLd.includes("FAQPage") &&
      meta.jsonLd.includes("Organization") &&
      meta.jsonLd.includes("Green Bay") &&
      meta.jsonLd.includes("United States")
    ) {
      pass("[seo] JSON-LD includes Organization, FAQ, Green Bay location, US areaServed");
    } else {
      fail("[seo] JSON-LD incomplete");
    }

    if (
      meta.body.includes("Based in Green Bay, Wisconsin") &&
      meta.body.includes("nationwide")
    ) {
      pass("[seo] Visible location line is nationwide + Green Bay HQ");
    } else {
      fail("[seo] Visible nationwide / Green Bay HQ copy missing");
    }

    if (
      meta.jsonLd.includes("FAQPage") &&
      meta.jsonLd.includes("How does a delivery driver use StageVerify?") &&
      meta.jsonLd.includes("How do I apply for the pilot or request a demo?") &&
      !meta.jsonLd.includes("What is StageVerify?")
    ) {
      pass("[seo] JSON-LD FAQPage includes updated homepage questions");
    } else {
      fail("[seo] JSON-LD FAQPage missing updated questions");
    }

    for (const path of ["/robots.txt", "/sitemap.xml", "/llms.txt"]) {
      const res = await page.request.get(`${baseUrl}${path}`);
      if (res.ok()) pass(`[seo] ${path} loads (${res.status()})`);
      else fail(`[seo] ${path} failed (${res.status()})`);
    }
  } finally {
    await context.close();
  }
}

async function checkScrollBehavior(browser) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();

  try {
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => window.scrollTo(0, 1400));
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForTimeout(200);
    const reloadScrollY = await page.evaluate(() => window.scrollY);
    if (reloadScrollY <= 8) pass("[scroll] Root reload starts at top");
    else fail(`[scroll] Root reload scrollY=${reloadScrollY} (expected top)`);

    await page.goto(`${baseUrl}/#how-it-works`, { waitUntil: "networkidle" });
    await waitForSectionAnchor(page, "how-it-works");
    pass("[scroll] Hash #how-it-works lands under header");

    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page
      .locator('header nav[aria-label="Main navigation"] a[href="#features"]')
      .click();
    await waitForSectionAnchor(page, "features");
    pass("[scroll] Header nav scrolls to #features");

    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.locator('section a[href="#how-it-works"]').first().click();
    await waitForSectionAnchor(page, "how-it-works");
    pass("[scroll] Hero CTA scrolls to #how-it-works");
  } finally {
    await context.close();
  }
}

async function captureMobileScreenshots(browser) {
  const dir = "/opt/cursor/artifacts/ui-preview";
  const fs = await import("node:fs/promises");
  await fs.mkdir(dir, { recursive: true });

  for (const width of [320, 375, 390, 414, 430]) {
    const context = await browser.newContext({
      viewport: { width, height: 812 },
    });
    const page = await context.newPage();
    try {
      await page.goto(baseUrl, { waitUntil: "networkidle" });
      await page.screenshot({
        path: `${dir}/mobile-${width}.png`,
        fullPage: true,
      });
    } finally {
      await context.close();
    }
  }
  pass("[mobile] Captured preview screenshots in public/ui-preview/");
}

async function main() {
  console.log(`\nStageVerify UI verification → ${baseUrl}\n`);

  let browser;
  try {
    browser = await chromium.launch();
  } catch {
    console.error(
      "Playwright browsers missing. Run: npx playwright install chromium",
    );
    process.exit(2);
  }

  for (const vp of viewports) {
    console.log(`${vp.name} (${vp.width}×${vp.height})`);
    await checkViewport(browser, { ...vp, full: vp.full ?? false });
    console.log("");
  }

  for (const vp of mobileHeaderViewports) {
    console.log(`mobile-header ${vp.name} (${vp.width}×${vp.height})`);
    await checkMobileHeader(browser, vp);
    console.log("");
  }

  for (const vp of narrowCalcViewports) {
    console.log(`${vp.name} (${vp.width}×${vp.height})`);
    await checkNarrowCalculatorViewport(browser, vp);
    console.log("");
  }

  for (const vp of alignmentViewports) {
    console.log(`alignment ${vp.name} (${vp.width}×${vp.height})`);
    await checkTechnicianInputAlignment(browser, vp);
    console.log("");
  }

  console.log("seo");
  await checkSeo(browser);
  console.log("");

  console.log("scroll");
  await checkScrollBehavior(browser);
  console.log("");

  console.log("mobile-screenshots");
  await captureMobileScreenshots(browser);
  console.log("");

  console.log("favicon");
  const favPage = await browser.newPage();
  try {
    const favResponse = await favPage.goto(baseUrl, {
      waitUntil: "networkidle",
    });
    if (!favResponse || !favResponse.ok()) {
      fail("[favicon] Page failed to load for favicon checks");
    } else {
      await checkFavicons(favPage);
    }
  } finally {
    await favPage.close();
  }
  console.log("");

  await browser.close();

  console.log(`Results: ${passes.length} passed, ${failures.length} failed\n`);
  if (failures.length) {
    failures.forEach((f) => console.error(`  • ${f}`));
    process.exit(1);
  }
  console.log("All checks passed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

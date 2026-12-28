#!/usr/bin/env node
/**
 * Unit-style checks for costCalculator.js formulas.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  CALCULATOR_DEFAULTS,
  DEFAULT_RECOVERY_PERCENT,
  STAGEVERIFY_MONTHLY_PRICE,
  STAGEVERIFY_ANNUAL_RECURRING,
  STAGEVERIFY_SETUP_FEE,
  STAGEVERIFY_FIRST_YEAR_COST,
  WORKDAYS_PER_MONTH,
  WEEKS_PER_MONTH,
  calculateFullCalculatorResults,
  calculateMaterialProcessCost,
  calculateRecoveryScenario,
  formatBreakEvenPercent,
  formatCalculatorCurrency,
  formatMonthlyBreakEvenMessage,
  formatDurationMinutesSeconds,
  getMonthlyBreakEvenState,
  getTechnicianBreakEvenSeconds,
  parseCalculatorField,
  parseCalculatorInputs,
  sanitizeNumber,
} from "../src/utils/costCalculator.js";

const failures = [];
const passes = [];

function pass(msg) {
  passes.push(msg);
  console.log(`PASS: ${msg}`);
}

function fail(msg) {
  failures.push(msg);
  console.error(`FAIL: ${msg}`);
}

function assert(condition, passMsg, failMsg) {
  if (condition) pass(passMsg);
  else fail(failMsg);
}

function approx(actual, expected, tolerance = 0.0001) {
  return Math.abs(actual - expected) <= tolerance;
}

const defaults = calculateMaterialProcessCost(CALCULATOR_DEFAULTS);
const fullDefaults = calculateFullCalculatorResults(CALCULATOR_DEFAULTS, DEFAULT_RECOVERY_PERCENT);

assert(WORKDAYS_PER_MONTH === 22, "WORKDAYS_PER_MONTH === 22", `expected 22`);
assert(WEEKS_PER_MONTH === 4.33, "WEEKS_PER_MONTH === 4.33", `expected 4.33`);
assert(STAGEVERIFY_MONTHLY_PRICE === 79, "monthly price 79", "");
assert(STAGEVERIFY_ANNUAL_RECURRING === 948, "annual recurring 948", "");
assert(STAGEVERIFY_SETUP_FEE === 150, "setup 150", "");
assert(STAGEVERIFY_FIRST_YEAR_COST === 1098, "first year 1098", "");

assert(defaults.techMonthlyHours === 11, "tech hours 11", `${defaults.techMonthlyHours}`);
assert(defaults.techMonthlyCost === 330, "tech cost 330", `${defaults.techMonthlyCost}`);
assert(approx(defaults.officeMonthlyCost, 36.08333333333333), "office cost", "");
assert(approx(defaults.dispatcherMonthlyCost, 46.90833333333333), "dispatcher cost", "");
assert(approx(defaults.managerMonthlyCost, 67.65625), "manager cost", "");
assert(approx(defaults.monthlyLaborHours, 15.690833333333334), "monthly labor hours", `${defaults.monthlyLaborHours}`);
assert(approx(defaults.monthlyTotal, 480.6479166666667), "monthly total", `${defaults.monthlyTotal}`);
assert(approx(defaults.annualTotal, 5767.775), "annual total", `${defaults.annualTotal}`);

const breakEven = getMonthlyBreakEvenState(defaults.monthlyTotal);
assert(breakEven.state === "normal", "break-even state normal", breakEven.state);
assert(formatBreakEvenPercent(breakEven.percent) === "16.4%", "break-even 16.4%", formatBreakEvenPercent(breakEven.percent));

const techBe = getTechnicianBreakEvenSeconds(5, 30, 6);
assert(techBe.state === "normal", "tech break-even normal", techBe.state);
assert(approx(techBe.totalSeconds, 86.18181818181818), "tech seconds ~86.18", `${techBe.totalSeconds}`);
assert(
  formatDurationMinutesSeconds(techBe.totalSeconds).includes("1 minute") &&
    formatDurationMinutesSeconds(techBe.totalSeconds).includes("26 seconds"),
  "tech duration formatted",
  formatDurationMinutesSeconds(techBe.totalSeconds),
);

const recovery25 = calculateRecoveryScenario(defaults.monthlyTotal, 25);
assert(approx(recovery25.monthlyLaborValueRecovered, 120.16197916666667), "25% recovered monthly", "");
assert(approx(recovery25.monthlyNetAfterSubscription, 41.16197916666667), "25% monthly net", "");
assert(approx(recovery25.annualNetAfterSubscription, 493.94375), "25% annual net", "");
assert(approx(recovery25.firstYearNetAfterStandardSetup, 343.94375), "25% first year net", "");

const recovery0 = calculateRecoveryScenario(defaults.monthlyTotal, 0);
assert(recovery0.monthlyNetAfterSubscription === -79, "0% monthly net -79", `${recovery0.monthlyNetAfterSubscription}`);
assert(recovery0.annualNetAfterSubscription === -948, "0% annual net -948", "");
assert(recovery0.firstYearNetAfterStandardSetup === -1098, "0% first-year net -1098", "");

assert(
  formatCalculatorCurrency(480.6479166666667) === "$480.65",
  "format monthly total $480.65",
  formatCalculatorCurrency(480.6479166666667),
);
assert(
  formatCalculatorCurrency(-79) === "-$79.00",
  "format -$79.00",
  formatCalculatorCurrency(-79),
);

const exact100 = getMonthlyBreakEvenState(79);
assert(exact100.state === "exact", "exact 100% state", exact100.state);

const above100 = getMonthlyBreakEvenState(50);
assert(above100.state === "above", "above 100% state", above100.state);

const techOnlyOne = calculateMaterialProcessCost({
  technicians: 1,
  techWage: 30,
  techMinutesPerDay: 5,
  officeWage: 25,
  officeMinutesPerWeek: 0,
  dispatcherWage: 32.5,
  dispatcherMinutesPerWeek: 0,
  managerWage: 37.5,
  managerMinutesPerWeek: 0,
});
assert(
  formatCalculatorCurrency(techOnlyOne.monthlyTotal) === "$55.00",
  "one tech 5 min/day monthly $55.00",
  formatCalculatorCurrency(techOnlyOne.monthlyTotal),
);
const above55Message = formatMonthlyBreakEvenMessage(techOnlyOne.monthlyTotal);
assert(
  above55Message ===
    "Even recovering all $55.00 of your entered monthly labor would not cover the $79.00 monthly subscription. Break-even would require recovering 143.6% of your entered monthly labor.",
  "above-100% break-even copy at $55 labor",
  above55Message,
);

const zeroLabor = getMonthlyBreakEvenState(0);
assert(zeroLabor.state === "none", "zero labor break-even none", "");

const zeroTech = getTechnicianBreakEvenSeconds(0, 30, 6);
assert(zeroTech.state === "none", "zero tech count", "");

const exceeds = getTechnicianBreakEvenSeconds(5, 30, 1);
assert(exceeds.state === "exceeds_baseline", "exceeds baseline", exceeds.state);

const subSecond = formatDurationMinutesSeconds(0.4);
assert(subSecond === "less than 1 second", "sub-second duration", subSecond);

const parsedInvalid = parseCalculatorInputs({
  technicians: "4.5",
  techWage: "30",
  techMinutesPerDay: "6",
  officeWage: "25",
  officeMinutesPerWeek: "20",
  dispatcherWage: "32.5",
  dispatcherMinutesPerWeek: "20",
  managerWage: "37.5",
  managerMinutesPerWeek: "25",
});
assert(!parsedInvalid.allValid, "fractional technicians invalid", "");

assert(parseCalculatorField("", "techWage").valid === false, "empty invalid", "");
assert(parseCalculatorField("-1", "techWage").valid === false, "negative invalid", "");
assert(parseCalculatorField("0", "techWage").valid === true, "zero valid", "");

const negativeInputs = calculateMaterialProcessCost({
  technicians: -5,
  techWage: NaN,
});
const negativeFinite = Object.values(negativeInputs).every((v) => Number.isFinite(v));
assert(negativeFinite, "sanitize prevents NaN", "");

assert(!("monthlySavingsCeiling" in defaults), "no monthlySavingsCeiling", "");

const techOnlyDoublingBase = {
  ...CALCULATOR_DEFAULTS,
  officeMinutesPerWeek: 0,
  dispatcherMinutesPerWeek: 0,
  managerMinutesPerWeek: 0,
};
const techOnlyFive = calculateMaterialProcessCost({ ...techOnlyDoublingBase, technicians: 5 });
const techOnlyTen = calculateMaterialProcessCost({ ...techOnlyDoublingBase, technicians: 10 });
assert(approx(techOnlyTen.monthlyTotal, techOnlyFive.monthlyTotal * 2), "linearity monthly", "");
assert(approx(techOnlyTen.annualTotal, techOnlyFive.annualTotal * 2), "linearity annual", "");

const __dirname = dirname(fileURLToPath(import.meta.url));
const calcSource = readFileSync(
  join(__dirname, "../src/components/sections/CostCalculator.astro"),
  "utf8",
);

const requiredCalcLabels = [
  "sectionCopy.costCalculator.title",
  "sectionCopy.costCalculator.recoveryScenarioLabel",
  "sectionCopy.costCalculator.resetLabel",
  "Estimated monthly labor cost",
  "Estimated monthly labor hours",
  "Monthly subscription break-even",
  'data-calc-group="break-even"',
  "calc-recovery-percent",
];
for (const label of requiredCalcLabels) {
  assert(calcSource.includes(label), `CostCalculator contains ${label}`, `missing ${label}`);
}
assert(
  calcSource.includes("data-pilot-cta"),
  "CostCalculator pilot CTA has data-pilot-cta",
  "missing data-pilot-cta on calculator CTA",
);
assert(
  calcSource.includes("formatMonthlyBreakEvenMessage"),
  "CostCalculator uses formatMonthlyBreakEvenMessage",
  "missing shared break-even formatter import",
);

const absentPatterns = [
  "monthlySavingsCeiling",
  "<details",
  "POTENTIAL SAVINGS CEILING",
  'name="reductionPercent"',
];
for (const pattern of absentPatterns) {
  assert(!calcSource.includes(pattern), `absent ${pattern}`, `still has ${pattern}`);
}

console.log(`\nResults: ${passes.length} passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
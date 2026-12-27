/**
 * Direct-wage estimate for shop material-handling time.
 * Conservative shop-month assumptions — not ROI and not guaranteed savings.
 */

export const WORKDAYS_PER_MONTH = 22;
export const WEEKS_PER_MONTH = 4.33;

/** One location, base staging capacity (up to 15 spots). */
export const STAGEVERIFY_MONTHLY_PRICE = 79;
export const STAGEVERIFY_ANNUAL_RECURRING = 948;
export const STAGEVERIFY_SETUP_FEE = 150;
export const STAGEVERIFY_FIRST_YEAR_COST =
  STAGEVERIFY_ANNUAL_RECURRING + STAGEVERIFY_SETUP_FEE;

export const DEFAULT_RECOVERY_PERCENT = 25;

export const CALCULATOR_DEFAULTS = {
  technicians: 5,
  techWage: 30,
  techMinutesPerDay: 6,
  officeWage: 25,
  officeMinutesPerWeek: 20,
  dispatcherWage: 32.5,
  dispatcherMinutesPerWeek: 20,
  managerWage: 37.5,
  managerMinutesPerWeek: 25,
};

export const INPUT_BOUNDS = {
  maxTechnicians: 10_000,
  maxWage: 10_000,
  maxDailyMinutes: 24 * 60,
  maxWeeklyMinutes: 24 * 60 * 7,
};

const FIELD_KEYS = [
  "technicians",
  "techWage",
  "techMinutesPerDay",
  "officeWage",
  "officeMinutesPerWeek",
  "dispatcherWage",
  "dispatcherMinutesPerWeek",
  "managerWage",
  "managerMinutesPerWeek",
];

const INTEGER_FIELDS = new Set(["technicians"]);

/**
 * @param {unknown} value
 * @param {{ min?: number, max?: number }} [opts]
 * @returns {number}
 */
export function sanitizeNumber(value, opts = {}) {
  const min = opts.min ?? 0;
  const max = opts.max ?? Number.MAX_SAFE_INTEGER;
  const raw =
    typeof value === "number"
      ? value
      : Number.parseFloat(String(value).replace(/,/g, "").trim());

  if (!Number.isFinite(raw) || raw < min) return 0;
  if (raw > max) return max;
  return raw;
}

/**
 * @param {unknown} raw
 * @param {string} field
 * @returns {{ valid: boolean, value?: number, message?: string }}
 */
export function parseCalculatorField(raw, field) {
  const str = raw === null || raw === undefined ? "" : String(raw).trim();
  if (str === "") {
    return { valid: false, message: "Enter a value." };
  }

  const parsed = Number.parseFloat(str.replace(/,/g, ""));
  if (!Number.isFinite(parsed)) {
    return { valid: false, message: "Enter a valid number." };
  }
  if (parsed < 0) {
    return { valid: false, message: "Value cannot be negative." };
  }

  let max = INPUT_BOUNDS.maxWage;
  if (field === "technicians") max = INPUT_BOUNDS.maxTechnicians;
  else if (field === "techMinutesPerDay") max = INPUT_BOUNDS.maxDailyMinutes;
  else if (field.endsWith("MinutesPerWeek")) max = INPUT_BOUNDS.maxWeeklyMinutes;
  else if (field.endsWith("Wage")) max = INPUT_BOUNDS.maxWage;

  if (parsed > max) {
    return { valid: false, message: `Maximum is ${max.toLocaleString("en-US")}.` };
  }

  if (INTEGER_FIELDS.has(field) && !Number.isInteger(parsed)) {
    return { valid: false, message: "Enter a whole number of technicians." };
  }

  return { valid: true, value: parsed };
}

/**
 * @param {Record<string, unknown>} raw
 * @returns {{ allValid: boolean, fields: Record<string, { valid: boolean, value?: number, message?: string }>, values: Partial<typeof CALCULATOR_DEFAULTS> }}
 */
export function parseCalculatorInputs(raw = {}) {
  /** @type {Record<string, { valid: boolean, value?: number, message?: string }>} */
  const fields = {};
  /** @type {Partial<typeof CALCULATOR_DEFAULTS>} */
  const values = {};
  let allValid = true;

  for (const key of FIELD_KEYS) {
    const result = parseCalculatorField(raw[key], key);
    fields[key] = result;
    if (result.valid && result.value !== undefined) {
      values[key] = result.value;
    } else {
      allValid = false;
    }
  }

  return { allValid, fields, values };
}

/**
 * @param {Partial<typeof CALCULATOR_DEFAULTS>} inputs
 */
export function calculateMaterialProcessCost(inputs = {}) {
  const technicians = sanitizeNumber(inputs.technicians, {
    max: INPUT_BOUNDS.maxTechnicians,
  });
  const techWage = sanitizeNumber(inputs.techWage, { max: INPUT_BOUNDS.maxWage });
  const techMinutesPerDay = sanitizeNumber(inputs.techMinutesPerDay, {
    max: INPUT_BOUNDS.maxDailyMinutes,
  });
  const officeWage = sanitizeNumber(inputs.officeWage, { max: INPUT_BOUNDS.maxWage });
  const officeMinutesPerWeek = sanitizeNumber(inputs.officeMinutesPerWeek, {
    max: INPUT_BOUNDS.maxWeeklyMinutes,
  });
  const dispatcherWage = sanitizeNumber(inputs.dispatcherWage, {
    max: INPUT_BOUNDS.maxWage,
  });
  const dispatcherMinutesPerWeek = sanitizeNumber(inputs.dispatcherMinutesPerWeek, {
    max: INPUT_BOUNDS.maxWeeklyMinutes,
  });
  const managerWage = sanitizeNumber(inputs.managerWage, { max: INPUT_BOUNDS.maxWage });
  const managerMinutesPerWeek = sanitizeNumber(inputs.managerMinutesPerWeek, {
    max: INPUT_BOUNDS.maxWeeklyMinutes,
  });

  const techMonthlyHours =
    (technicians * techMinutesPerDay * WORKDAYS_PER_MONTH) / 60;
  const techMonthlyCost = techMonthlyHours * techWage;

  const officeMonthlyHours =
    (officeMinutesPerWeek * WEEKS_PER_MONTH) / 60;
  const officeMonthlyCost = officeMonthlyHours * officeWage;

  const dispatcherMonthlyHours =
    (dispatcherMinutesPerWeek * WEEKS_PER_MONTH) / 60;
  const dispatcherMonthlyCost = dispatcherMonthlyHours * dispatcherWage;

  const managerMonthlyHours =
    (managerMinutesPerWeek * WEEKS_PER_MONTH) / 60;
  const managerMonthlyCost = managerMonthlyHours * managerWage;

  const monthlyLaborHours =
    techMonthlyHours +
    officeMonthlyHours +
    dispatcherMonthlyHours +
    managerMonthlyHours;

  const monthlyTotal =
    techMonthlyCost +
    officeMonthlyCost +
    dispatcherMonthlyCost +
    managerMonthlyCost;
  const annualTotal = monthlyTotal * 12;

  const result = {
    techMonthlyHours,
    techMonthlyCost,
    officeMonthlyHours,
    officeMonthlyCost,
    dispatcherMonthlyHours,
    dispatcherMonthlyCost,
    managerMonthlyHours,
    managerMonthlyCost,
    monthlyLaborHours,
    monthlyTotal,
    annualTotal,
  };

  for (const [key, value] of Object.entries(result)) {
    if (!Number.isFinite(value)) {
      result[key] = 0;
    }
  }

  return result;
}

/**
 * @param {number} monthlyLaborCost
 * @returns {{ percent: number | null, state: 'none' | 'normal' | 'exact' | 'above' }}
 */
export function getMonthlyBreakEvenState(monthlyLaborCost) {
  if (!Number.isFinite(monthlyLaborCost) || monthlyLaborCost <= 0) {
    return { percent: null, state: "none" };
  }
  const percent = (STAGEVERIFY_MONTHLY_PRICE / monthlyLaborCost) * 100;
  if (percent > 100) return { percent, state: "above" };
  if (Math.abs(percent - 100) < 1e-9) return { percent: 100, state: "exact" };
  return { percent, state: "normal" };
}

/**
 * @param {number} monthlyLaborCost
 */
export function formatMonthlyBreakEvenMessage(monthlyLaborCost) {
  const state = getMonthlyBreakEvenState(monthlyLaborCost);
  if (state.state === "none") {
    return "Enter a positive estimated monthly labor cost to see monthly subscription break-even.";
  }
  if (state.state === "above") {
    const laborFormatted = formatCalculatorCurrency(monthlyLaborCost);
    const subFormatted = formatCalculatorCurrency(STAGEVERIFY_MONTHLY_PRICE);
    return `Even recovering all ${laborFormatted} of your entered monthly labor would not cover the ${subFormatted} monthly subscription. Break-even would require recovering ${formatBreakEvenPercent(state.percent)} of your entered monthly labor.`;
  }
  if (state.state === "exact") {
    return "Recovering all of your estimated material-handling labor cost would be required to cover the monthly subscription.";
  }
  return `StageVerify would need to recover ${formatBreakEvenPercent(state.percent)} of your estimated material-handling labor cost to cover the monthly subscription.`;
}

/**
 * @param {number} technicians
 * @param {number} techWage
 * @param {number} enteredDailyMinutes
 * @returns {{ totalSeconds: number | null, state: 'none' | 'normal' | 'exceeds_baseline' }}
 */
export function getTechnicianBreakEvenSeconds(
  technicians,
  techWage,
  enteredDailyMinutes,
) {
  if (
    !Number.isFinite(technicians) ||
    !Number.isFinite(techWage) ||
    technicians <= 0 ||
    techWage <= 0
  ) {
    return { totalSeconds: null, state: "none" };
  }
  const totalSeconds =
    (STAGEVERIFY_MONTHLY_PRICE * 3600) / (technicians * techWage * WORKDAYS_PER_MONTH);

  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    return { totalSeconds: null, state: "none" };
  }

  const dailySecondsNeeded = totalSeconds;
  const enteredSeconds = (enteredDailyMinutes || 0) * 60;
  if (enteredSeconds > 0 && dailySecondsNeeded > enteredSeconds + 1e-9) {
    return { totalSeconds, state: "exceeds_baseline" };
  }
  if (enteredSeconds === 0 && dailySecondsNeeded > 0) {
    return { totalSeconds, state: "exceeds_baseline" };
  }

  return { totalSeconds, state: "normal" };
}

/**
 * @param {number} monthlyLaborCost
 * @param {number} recoveryPercent
 */
export function calculateRecoveryScenario(monthlyLaborCost, recoveryPercent) {
  const pct = sanitizeNumber(recoveryPercent, { min: 0, max: 100 });
  const labor = Number.isFinite(monthlyLaborCost) ? monthlyLaborCost : 0;
  const recovered = (labor * pct) / 100;
  const monthlyNet = recovered - STAGEVERIFY_MONTHLY_PRICE;
  const annualNet = 12 * recovered - STAGEVERIFY_ANNUAL_RECURRING;
  const firstYearNet = 12 * recovered - STAGEVERIFY_FIRST_YEAR_COST;

  return {
    recoveryPercent: pct,
    monthlyLaborValueRecovered: recovered,
    monthlyNetAfterSubscription: monthlyNet,
    annualNetAfterSubscription: annualNet,
    firstYearNetAfterStandardSetup: firstYearNet,
  };
}

/**
 * @param {number} value
 */
export function formatCalculatorCurrency(value) {
  const n = Number.isFinite(value) ? value : 0;
  const normalized = Object.is(n, -0) ? 0 : n;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(normalized);
}

/**
 * @param {number} value
 * @param {Intl.NumberFormatOptions} [options]
 */
export function formatCurrency(value, options = {}) {
  const n = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n >= 100 ? 0 : 2,
    ...options,
  }).format(n);
}

/**
 * @param {number} value
 */
export function formatHours(value) {
  const n = Number.isFinite(value) ? value : 0;
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(n)} hrs`;
}

/**
 * @param {number} percent
 */
export function formatBreakEvenPercent(percent) {
  if (!Number.isFinite(percent)) return "";
  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(percent)}%`;
}

/**
 * @param {number} totalSeconds
 */
export function formatDurationMinutesSeconds(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    return "less than 1 second";
  }
  if (totalSeconds < 1) {
    return "less than 1 second";
  }
  const rounded = Math.round(totalSeconds);
  if (rounded < 1) {
    return "less than 1 second";
  }
  const minutes = Math.floor(rounded / 60);
  const seconds = rounded % 60;
  const parts = [];
  if (minutes > 0) {
    parts.push(`${minutes} minute${minutes === 1 ? "" : "s"}`);
  }
  if (seconds > 0 || minutes === 0) {
    parts.push(`${seconds} second${seconds === 1 ? "" : "s"}`);
  }
  return parts.join(" and ");
}

/**
 * @param {Partial<typeof CALCULATOR_DEFAULTS>} inputs
 * @param {number} recoveryPercent
 */
export function calculateFullCalculatorResults(
  inputs = {},
  recoveryPercent = DEFAULT_RECOVERY_PERCENT,
) {
  const labor = calculateMaterialProcessCost(inputs);
  const breakEven = getMonthlyBreakEvenState(labor.monthlyTotal);
  const techBreakEven = getTechnicianBreakEvenSeconds(
    sanitizeNumber(inputs.technicians, { max: INPUT_BOUNDS.maxTechnicians }),
    sanitizeNumber(inputs.techWage, { max: INPUT_BOUNDS.maxWage }),
    sanitizeNumber(inputs.techMinutesPerDay, { max: INPUT_BOUNDS.maxDailyMinutes }),
  );
  const recovery = calculateRecoveryScenario(labor.monthlyTotal, recoveryPercent);

  return {
    ...labor,
    breakEven,
    techBreakEven,
    recovery,
  };
}
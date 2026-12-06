// Pure calculation logic, kept separate from the UI so it is easy to read and test.

export const REGULAR_HOURS = 40;
export const OVERTIME_MULTIPLIER = 1.5;

/**
 * Calculates pay according to the assignment rules.
 *
 * @param {number} hours       Number of hours worked
 * @param {number} hourlyRate  Hourly rate in dollars
 * @param {number} taxRate     Tax rate as a decimal (e.g. 0.13 for 13%)
 * @returns {{pay:number, overtimePay:number, totalPay:number, tax:number}}
 */
export function calculatePay(hours, hourlyRate, taxRate) {
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS) {
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    pay = REGULAR_HOURS * hourlyRate;
    overtimePay = (hours - REGULAR_HOURS) * hourlyRate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate; // as specified: tax = pay x tax_rate

  return { pay, overtimePay, totalPay, tax };
}

/**
 * Converts a text field value into a number.
 * Returns null when the text is empty or not a valid, non-negative number,
 * so the screen can show an error instead of crashing or showing NaN.
 */
export function parseNonNegativeNumber(text) {
  const trimmed = String(text ?? '').trim();
  if (trimmed === '') return null;
  // Only digits with an optional single decimal point (no letters, no minus sign).
  if (!/^\d*\.?\d+$|^\d+\.$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

/** Formats a number as Canadian dollars, e.g. 1234.5 -> "$1,234.50". */
export function formatMoney(value) {
  return value.toLocaleString('en-CA', {
    style: 'currency',
    currency: 'CAD',
  });
}

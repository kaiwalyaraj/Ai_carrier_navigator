/**
 * Centralized Currency Formatting & Salary Normalization Utility for Indian Rupee (INR - ₹)
 * 
 * Conversion Logic:
 * - Benchmark Forex Rate: 1 USD = 86.0 INR (RBI Reference Rate 2025-2026)
 * - 1 Lakh INR = 1,00,000 INR
 * - 1 Crore INR = 1,00,00,000 INR
 * - Formats numbers using standard Indian numeral system (en-IN).
 */

export const USD_TO_INR_RATE = 86.0;
export const SALARY_METADATA = {
  geography: 'India & Global Equivalent',
  currency: 'INR (₹)',
  exchangeRate: '1 USD = ₹86.00 INR (RBI Reference Benchmark 2026)',
  period: 'Per Annum (LPA / Annual CTC)',
};

/**
 * Format an amount in INR with standard Indian comma grouping (en-IN).
 * e.g., 1200000 -> ₹12,00,000
 */
export function formatINR(amount: number): string {
  if (isNaN(amount) || amount === null || amount === undefined) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a USD salary into Indian Rupees (INR).
 * 
 * @param usdAmount Annual salary in USD
 * @param options.compact If true, outputs e.g. "₹82.6 Lakh/yr" or "₹1.25 Cr/yr"
 * @param options.period 'annual' | 'monthly'
 */
export function formatSalaryINR(
  usdAmount: number,
  options: { compact?: boolean; period?: 'annual' | 'monthly' } = { compact: false, period: 'annual' }
): string {
  if (!usdAmount || isNaN(usdAmount)) return '₹0';

  const inrAmount = usdAmount * USD_TO_INR_RATE;
  const targetAmount = options.period === 'monthly' ? inrAmount / 12 : inrAmount;

  if (options.compact) {
    if (targetAmount >= 10000000) {
      const cr = (targetAmount / 10000000).toFixed(2);
      return `₹${cr} Cr${options.period === 'monthly' ? '/mo' : '/yr'}`;
    }
    const lakhs = (targetAmount / 100000).toFixed(1);
    return `₹${lakhs} Lakh${options.period === 'monthly' ? '/mo' : '/yr'}`;
  }

  const formatted = formatINR(targetAmount);
  return `${formatted}${options.period === 'monthly' ? ' / mo' : ' / yr'}`;
}

/**
 * Formats a salary range (entry to senior) in INR.
 * e.g., "₹82.6 Lakh - ₹2.02 Cr / yr"
 */
export function formatSalaryRangeINR(
  entryUsd: number,
  seniorUsd: number,
  options: { compact?: boolean } = { compact: true }
): string {
  const entry = formatSalaryINR(entryUsd, { compact: options.compact, period: 'annual' });
  const senior = formatSalaryINR(seniorUsd, { compact: options.compact, period: 'annual' });
  return `${entry.replace('/yr', '').trim()} – ${senior}`;
}

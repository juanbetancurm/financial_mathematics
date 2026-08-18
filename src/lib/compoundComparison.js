import { compoundFuture, simpleFuture } from './finance.js';

/**
 * Build the shared period-by-period model used by every simulator view.
 * `rate` is the decimal periodic rate (5% = 0.05).
 */
export function buildComparisonRows(capital, rate, maxPeriod) {
  if (!Number.isFinite(capital) || capital <= 0) {
    throw new RangeError('The capital must be a positive number.');
  }
  if (!Number.isFinite(rate) || rate < 0) {
    throw new RangeError('The rate must be a non-negative number.');
  }
  if (!Number.isInteger(maxPeriod) || maxPeriod < 0) {
    throw new RangeError('The maximum period must be a non-negative integer.');
  }

  return Array.from({ length: maxPeriod + 1 }, (_, period) => {
    const simpleAmount = simpleFuture(capital, rate, period);
    const compoundAmount = compoundFuture(capital, rate, period);
    const compoundBase = period === 0 ? capital : compoundFuture(capital, rate, period - 1);

    return {
      period,
      simpleBase: capital,
      simpleInterest: period === 0 ? 0 : capital * rate,
      simpleAmount,
      compoundBase,
      compoundInterest: period === 0 ? 0 : compoundBase * rate,
      compoundAmount,
      gap: compoundAmount - simpleAmount,
    };
  });
}

/**
 * @author Mallikarjun Maralinganavar
 * Configuration limits and shared formatting utilities.
 */

export const LIMITS = {
  amount: { min: 0, maxInput: 100000000, maxSlider: 10000000 },
  rate:   { min: 0, maxInput: 50,        maxSlider: 30 },
  years:  { min: 0, max: 30 },
  months: { min: 0, max: 11 },
};

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(value) {
  return inrFormatter.format(Math.round(value));
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
/**
 * @author Mallikarjun Maralinganavar
 * Generates and downloads the EMI summary and monthly schedule as CSV.
 */

import { buildAmortizationSchedule } from "./calculator.js";

function escapeCsvCell(value) {
  const str = String(value);
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export function exportToCSV(calculation) {
  if (!calculation) return;

  const {
    principal,
    annualRate,
    years,
    months,
    totalMonths,
    emi,
    totalInterest,
    totalPayable,
  } = calculation;

  const schedule = buildAmortizationSchedule(principal, annualRate, totalMonths, emi);

  const rows = [
    ["Loan EMI Summary", ""],
    ["Loan Amount (INR)", principal.toFixed(2)],
    ["Annual Interest Rate (%)", annualRate],
    ["Loan Tenure", `${years} Years ${months} Months (${totalMonths} Months)`],
    ["Monthly EMI (INR)", emi.toFixed(2)],
    ["Total Interest (INR)", totalInterest.toFixed(2)],
    ["Total Payable (INR)", totalPayable.toFixed(2)],
    [],
    [
      "Month",
      "Opening Balance (INR)",
      "Monthly EMI (INR)",
      "Principal Paid (INR)",
      "Interest Paid (INR)",
      "Closing Balance (INR)",
    ],
    ...schedule.map((row) => [
      row.month,
      row.openingBalance.toFixed(2),
      row.payment.toFixed(2),
      row.principalPaid.toFixed(2),
      row.interestPaid.toFixed(2),
      row.closingBalance.toFixed(2),
    ]),
  ];

  const csvContent =
    "\uFEFF" + rows.map((row) => row.map(escapeCsvCell).join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `emi-schedule-${Math.round(principal)}-${totalMonths}m.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
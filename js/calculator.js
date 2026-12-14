/**
 * @author Mallikarjun Maralinganavar
 * Core EMI calculation and monthly amortization schedule logic.
 */

export function computeLoanMetrics(principal, annualRate, totalMonths) {
  let emi;

  if (annualRate === 0) {
    emi = principal / totalMonths;
  } else {
    const monthlyRate = annualRate / 12 / 100;
    const compoundFactor = Math.pow(1 + monthlyRate, totalMonths);
    emi = (principal * monthlyRate * compoundFactor) / (compoundFactor - 1);
  }

  const totalPayable = emi * totalMonths;
  const totalInterest = Math.max(0, totalPayable - principal);

  return { emi, totalPayable, totalInterest };
}

export function buildAmortizationSchedule(principal, annualRate, totalMonths, emi) {
  const schedule = [];
  const monthlyRate = annualRate / 12 / 100;
  let balance = principal;

  for (let month = 1; month <= totalMonths; month++) {
    const openingBalance = balance;
    const interestPaid = annualRate === 0 ? 0 : openingBalance * monthlyRate;

    let principalPaid, payment, closingBalance;

    if (month === totalMonths) {
      principalPaid = openingBalance;
      payment = principalPaid + interestPaid;
      closingBalance = 0;
    } else {
      principalPaid = emi - interestPaid;
      payment = emi;
      closingBalance = Math.max(0, openingBalance - principalPaid);
    }

    schedule.push({
      month,
      openingBalance,
      payment,
      principalPaid,
      interestPaid,
      closingBalance,
    });

    balance = closingBalance;
  }

  return schedule;
}
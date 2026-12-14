/**
 * @author Mallikarjun Maralinganavar
 * DOM references and UI rendering helpers.
 */

import { formatINR } from "./config.js";

export const dom = {
  amountInput:      document.getElementById("amountInput"),
  amountSlider:     document.getElementById("amountSlider"),
  amountError:      document.getElementById("amountError"),
  rateInput:        document.getElementById("rateInput"),
  rateSlider:       document.getElementById("rateSlider"),
  rateError:        document.getElementById("rateError"),
  yearsInput:       document.getElementById("yearsInput"),
  yearsSlider:      document.getElementById("yearsSlider"),
  monthsInput:      document.getElementById("monthsInput"),
  monthsSlider:     document.getElementById("monthsSlider"),
  tenureError:      document.getElementById("tenureError"),
  totalTenureBadge: document.getElementById("totalTenureBadge"),
  resetBtn:         document.getElementById("resetBtn"),
  exportCsvBtn:     document.getElementById("exportCsvBtn"),
  resultsSection:   document.getElementById("resultsSection"),
  emiOutput:        document.getElementById("emiOutput"),
  principalOutput:  document.getElementById("principalOutput"),
  interestOutput:   document.getElementById("interestOutput"),
  totalOutput:      document.getElementById("totalOutput"),
  principalBar:     document.getElementById("principalBar"),
  interestBar:      document.getElementById("interestBar"),
  principalPct:     document.getElementById("principalPct"),
  interestPct:      document.getElementById("interestPct"),
};

export function setErrorState(inputElements, errorEl, message) {
  errorEl.textContent = message;
  const hasError = Boolean(message);
  inputElements.forEach((el) => {
    el.closest(".input-wrapper").classList.toggle("invalid", hasError);
  });
}

export function clearAllErrors() {
  setErrorState([dom.amountInput], dom.amountError, "");
  setErrorState([dom.rateInput], dom.rateError, "");
  setErrorState([dom.yearsInput, dom.monthsInput], dom.tenureError, "");
}

export function updateTenureBadge(totalMonths) {
  dom.totalTenureBadge.textContent = `Total: ${totalMonths} ${totalMonths === 1 ? "month" : "months"}`;
}

export function showInvalidState() {
  dom.exportCsvBtn.disabled = true;
  dom.resultsSection.classList.add("dimmed");
  dom.emiOutput.textContent = "—";
  dom.principalOutput.textContent = "—";
  dom.interestOutput.textContent = "—";
  dom.totalOutput.textContent = "—";
  dom.principalBar.style.width = "100%";
  dom.interestBar.style.width = "0%";
  dom.principalPct.textContent = "0%";
  dom.interestPct.textContent = "0%";
}

export function renderResults({ principal, emi, totalInterest, totalPayable }) {
  dom.resultsSection.classList.remove("dimmed");
  dom.exportCsvBtn.disabled = false;

  dom.emiOutput.textContent = formatINR(emi);
  dom.principalOutput.textContent = formatINR(principal);
  dom.interestOutput.textContent = formatINR(totalInterest);
  dom.totalOutput.textContent = formatINR(totalPayable);

  const pPct = totalPayable > 0 ? (principal / totalPayable) * 100 : 100;
  const iPct = 100 - pPct;

  dom.principalBar.style.width = `${pPct.toFixed(2)}%`;
  dom.interestBar.style.width = `${iPct.toFixed(2)}%`;
  dom.principalPct.textContent = `${Math.round(pPct)}%`;
  dom.interestPct.textContent = `${Math.round(iPct)}%`;
}
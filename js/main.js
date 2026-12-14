/**
 * @author Mallikarjun Maralinganavar
 * Application entry point: validates inputs and connects all modules.
 */

import { LIMITS, clamp } from "./config.js";
import { computeLoanMetrics } from "./calculator.js";
import { exportToCSV } from "./csvExport.js";
import {
  dom,
  setErrorState,
  clearAllErrors,
  updateTenureBadge,
  showInvalidState,
  renderResults,
} from "./ui.js";

let latestCalculation = null;

function validateAndCalculate(showErrors = true) {
  if (!showErrors) {
    latestCalculation = null;
    clearAllErrors();
    updateTenureBadge(0);
    showInvalidState();
    return;
  }

  const amountRaw = dom.amountInput.value.trim();
  const rateRaw   = dom.rateInput.value.trim();
  const yearsRaw  = dom.yearsInput.value.trim();
  const monthsRaw = dom.monthsInput.value.trim();

  const amountVal = parseFloat(amountRaw);
  const rateVal   = rateRaw === "" ? 0 : parseFloat(rateRaw);
  const yearsVal  = yearsRaw === "" ? 0 : Number(yearsRaw);
  const monthsVal = monthsRaw === "" ? 0 : Number(monthsRaw);

  let isValid = true;

  // Loan Amount
  if (amountRaw === "" || isNaN(amountVal) || amountVal <= 0) {
    setErrorState([dom.amountInput], dom.amountError, "Enter a loan amount greater than ₹0.");
    isValid = false;
  } else if (amountVal > LIMITS.amount.maxInput) {
    setErrorState([dom.amountInput], dom.amountError, "Maximum loan amount is ₹10,00,00,000.");
    isValid = false;
  } else {
    setErrorState([dom.amountInput], dom.amountError, "");
  }

  // Annual Interest Rate
  if (isNaN(rateVal) || rateVal < LIMITS.rate.min) {
    setErrorState([dom.rateInput], dom.rateError, "Interest rate must be 0% or higher.");
    isValid = false;
  } else if (rateVal > LIMITS.rate.maxInput) {
    setErrorState([dom.rateInput], dom.rateError, "Interest rate cannot exceed 50%.");
    isValid = false;
  } else {
    setErrorState([dom.rateInput], dom.rateError, "");
  }

  // Tenure (Years + Months)
  const yearsInvalid  = !Number.isInteger(yearsVal)  || yearsVal < LIMITS.years.min   || yearsVal > LIMITS.years.max;
  const monthsInvalid = !Number.isInteger(monthsVal) || monthsVal < LIMITS.months.min || monthsVal > LIMITS.months.max;
  const totalMonths   = !yearsInvalid && !monthsInvalid ? yearsVal * 12 + monthsVal : 0;

  updateTenureBadge(totalMonths);

  if (yearsInvalid) {
    setErrorState([dom.yearsInput], dom.tenureError, "Years must be a whole number between 0 and 30.");
    dom.monthsInput.closest(".input-wrapper").classList.remove("invalid");
    isValid = false;
  } else if (monthsInvalid) {
    setErrorState([dom.monthsInput], dom.tenureError, "Months must be a whole number between 0 and 11.");
    dom.yearsInput.closest(".input-wrapper").classList.remove("invalid");
    isValid = false;
  } else if (totalMonths <= 0) {
    setErrorState([dom.yearsInput, dom.monthsInput], dom.tenureError, "Enter at least 1 month or 1 year to calculate EMI.");
    isValid = false;
  } else {
    setErrorState([dom.yearsInput, dom.monthsInput], dom.tenureError, "");
  }

  if (!isValid) {
    latestCalculation = null;
    showInvalidState();
    return;
  }

  const metrics = computeLoanMetrics(amountVal, rateVal, totalMonths);
  latestCalculation = {
    principal: amountVal,
    annualRate: rateVal,
    years: yearsVal,
    months: monthsVal,
    totalMonths,
    ...metrics,
  };

  renderResults(latestCalculation);
}

// Helper to bind any input <-> slider pair cleanly
function bindPair(inputEl, sliderEl, { min, max, parse, formatSlider }) {
  inputEl.addEventListener("input", () => {
    const val = parse(inputEl.value);
    sliderEl.value = isNaN(val) ? 0 : clamp(val, min, max);
    validateAndCalculate(true);
  });

  sliderEl.addEventListener("input", () => {
    inputEl.value = formatSlider ? formatSlider(sliderEl.value) : sliderEl.value;
    validateAndCalculate(true);
  });
}

bindPair(dom.amountInput, dom.amountSlider, {
  min: LIMITS.amount.min,
  max: LIMITS.amount.maxSlider,
  parse: parseFloat,
});

bindPair(dom.rateInput, dom.rateSlider, {
  min: LIMITS.rate.min,
  max: LIMITS.rate.maxSlider,
  parse: parseFloat,
  formatSlider: (v) => parseFloat(v).toString(),
});

bindPair(dom.yearsInput, dom.yearsSlider, {
  min: LIMITS.years.min,
  max: LIMITS.years.max,
  parse: (v) => parseInt(v, 10),
});

bindPair(dom.monthsInput, dom.monthsSlider, {
  min: LIMITS.months.min,
  max: LIMITS.months.max,
  parse: (v) => parseInt(v, 10),
});

dom.exportCsvBtn.addEventListener("click", () => exportToCSV(latestCalculation));

dom.resetBtn.addEventListener("click", () => {
  dom.amountInput.value = "";
  dom.amountSlider.value = 0;
  dom.rateInput.value = "";
  dom.rateSlider.value = 0;
  dom.yearsInput.value = "";
  dom.yearsSlider.value = 0;
  dom.monthsInput.value = "";
  dom.monthsSlider.value = 0;
  validateAndCalculate(false);
});

// Initial clean state
validateAndCalculate(false);
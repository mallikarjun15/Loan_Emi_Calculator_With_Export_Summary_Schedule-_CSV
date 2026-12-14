# Loan EMI Calculator (INR ₹)

An interactive, modular **Loan EMI Calculator** built with vanilla HTML, CSS, and ES6 JavaScript modules. It calculates monthly installments, total interest, and total payable amounts in Indian Rupees (`₹`), visualizes the principal-to-interest ratio, and exports a full month-by-month amortization schedule to CSV.

---

## Key Features

- **INR (`₹`) Formatting:** Uses the Indian numbering system (`en-IN`, e.g., `₹5,00,000`).
- **Floating-Point Interest Rate:** Accepts decimal rates (e.g., `8.75%`) and handles `0%` interest loans cleanly without division-by-zero errors.
- **Separate Years & Months Sliders:** Independent sliders for Years (`0–30`) and Months (`0–11`) with a live combined tenure badge.
- **Empty Initial State & Real-Time Validation:** Inputs start empty with no red errors on load; invalid entries show inline error messages and dim the results panel.
- **Visual Breakdown:** Stacked progress bar showing the exact percentage split between Principal and Total Interest.
- **CSV Export:** Downloads a spreadsheet-ready `.csv` file containing both the EMI summary and a full monthly amortization schedule.

---

## Technologies & Concepts Used

| Category | What Was Used |
| :--- | :--- |
| **Structure** | Semantic HTML5, ARIA live regions (`aria-live`, `role="alert"`) |
| **Styling** | CSS3 Custom Properties (`:root`), CSS Grid, Flexbox, responsive media queries |
| **Logic & Architecture** | Vanilla JavaScript (ES6 Modules: `import` / `export`) with separation of concerns |
| **Formatting** | `Intl.NumberFormat("en-IN")` for Indian currency formatting |
| **Data Export** | `Blob`, `URL.createObjectURL`, UTF-8 BOM (`\uFEFF`), RFC 4180 CSV escaping |

---

## Project Flow Diagram

```mermaid
flowchart TD
    A[User Enters Input or Moves Slider] --> B[main.js: Sync Input & Slider]
    B --> C{Validate Inputs<br/>Amount, Rate, Years, Months}

    C -- Invalid / Incomplete --> D[ui.js: Show Inline Error<br/>Dim Results & Disable CSV]
    C -- Valid --> E[calculator.js: Compute EMI,<br/>Total Interest & Total Payable]

    E --> F[ui.js: Render INR Results<br/>Update Progress Bar & Enable CSV]
    F --> G{User Clicks<br/>Export CSV?}

    G -- Yes --> H[calculator.js: Build Monthly<br/>Amortization Schedule]
    H --> I[csvExport.js: Generate Blob<br/>& Download .csv File]
    G -- No --> J[Ready for Next Input / Reset]
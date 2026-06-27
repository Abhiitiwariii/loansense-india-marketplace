# LoanSense — Indian Loan & Affordability Coach (Claude plugin)

An RBI-aware loan coach for Claude. Ask a plain-English question like
*"can I afford a ₹1.5cr home loan over 30 years?"* and it returns a
traffic-light **FOIR scorecard**, an **editable Excel model** (amortization,
prepayment, inflation), and a **one-page PDF** — with CIBIL-aware rate bands
and honest right-sizing advice.

## Install (one time)

In Claude Code or Cowork, add this marketplace and install the plugin:

```
/plugin marketplace add tabhilash19/loansense-india-marketplace
/plugin install loansense-india@loansense-marketplace
```

> Replace `tabhilash19` with your GitHub username if you fork it.
> To get later updates: `/plugin marketplace update loansense-marketplace`

## Use it

Just ask, e.g.:

> "I earn ₹1,82,200/month, have a ₹25,000 EMI, CIBIL 780, and want a
> ₹1.5cr home loan for 30 years — can I afford it?"

LoanSense replies verdict-first, then builds the Excel + PDF.

## What's inside

- `skills/loansense/SKILL.md` — the coach's instructions (verdict-first, no-slop output discipline)
- `references/calculations.md` — EMI / FOIR / prepayment / inflation formulas
- `references/credit-score.md` — CIBIL band → rate spread mapping
- `references/india-money-traps.md` — the behavioral coaching playbook
- `references/zapier-delivery.md` — optional email / Google Sheet / WhatsApp reminders

## Notes

- Educational planning tool. Actual approval and rates depend on CIBIL score,
  documentation, and lender policy. It never moves money or applies for a loan.
- Rate bands are illustrative and editable; the repo rate (5.25%, June 2026)
  is confirmed at run time.

## License

MIT © Abhilash Tiwari

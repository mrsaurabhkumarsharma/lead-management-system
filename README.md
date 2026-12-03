# Serverless Lead Management System

Every lead from a web form is validated, timestamped, logged to one Google Sheet and assigned to a salesperson, with no server to run.

> **Demo project.** Written from scratch with sample names and data (`sample_leads.csv`). It shows the design and is not a copy of any production system.

## Files
- `index.html` - form that posts JSON to the web app
- `Code.gs` - Apps Script backend: `doPost`, validation, round-robin owner assignment
- `tests/test.js` - checks the validation and assignment logic with Node
- `sample_leads.csv` - what the "Leads" sheet looks like

## Setup
1. Create a Google Sheet with a tab named `Leads` and header: timestamp, name, phone, email, source, requirement, owner.
2. Extensions > Apps Script, paste `Code.gs`, edit `SALES_TEAM`.
3. Deploy > New deployment > Web app, access "Anyone". Copy the URL into `ENDPOINT` in `index.html`.

## Test
```
node tests/test.js
```

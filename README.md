# Serverless Lead Management System

Leads used to arrive from many channels with no single log and no clear owner. This system puts every lead in one place, with a timestamp and an assigned salesperson, without running any server.

> The source code is not public. This repository documents how the system works. A live walkthrough is available on request.

## Features

- A validated web form captures each lead (name, phone, email, source, requirement)
- The form posts JSON to a **Google Apps Script** backend, so there are no servers to run or pay for
- Each lead is timestamped and logged to a structured Google Sheet
- Leads are assigned to the sales team for follow-up
- One sheet gives managers a single view of every lead and its owner

## How it works

```
Web form (HTML/CSS/JS)
   |  JSON over HTTPS
   v
Google Apps Script web app (doPost)
   |-- validates the data
   |-- adds a timestamp
   |-- assigns an owner from the sales team
   v
Google Sheet: one row per lead, ready for follow-up and reporting
```

## Tech stack

JavaScript, HTML, CSS, Google Apps Script, Google Sheets. Zero servers.

## My role

I designed the form, built the Apps Script backend and the assignment logic, and set up the lead sheet the sales team works from.

## Author

**Saurabh Kumar Sharma**, Automation Specialist  
[Portfolio](https://mrsaurabhkumarsharma.github.io) · [LinkedIn](https://www.linkedin.com/in/saurabh-sharma-7aa432416) · mrsaurabhkumarsharma@gmail.com

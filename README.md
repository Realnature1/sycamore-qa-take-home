# Sycamore QA Engineering Take-Home Assessment

My submission covers Sections 1, 2, 4, 5, 6, and 7

## How to run

**Section 2 — Postman.** 
Import the collection and environment JSON files from `02-postman`. 
Select the `ParaBank Demo` environment, then run the collection in Postman’s Collection Runner.

**Section 4 — Playwright.** Open `04-Playwright` and follow the setup and run commands in the [Playwright README](04-Playwright/README.md).

Sections 1, 5, 6, and 7 are documents or spreadsheets for review.

## Time spent

Clockify recorded **2 hours, 51 minutes, 21 seconds** across the assessment, including some Section 9 work. I paused the timer during some work, so the section times below are estimates. The Clockify screenshots were taken before a later Playwright rerun.

| Section | Estimated time |
| --- | --- |
| 1 — Business logic and edge cases | 20–30 minutes |
| 2 — Postman API testing | 1 hour 20–30 minutes |
| 4 — Playwright web automation | 45–55 minutes |
| 5 — Security and failure scenarios | 20–25 minutes |
| 6 — Bug reports | 15–25 minutes |
| 7 — Transfer test cases | 7–10 minutes |

[Clockify breakdown](Clockify%20time%201.png) 
[Clockify total](Clockify%20time%202.png)

## Assumptions

I used synthetic customer details and demo accounts. ParaBank is a shared demo, so users and account data may reset between runs.

## Unfinished work and next steps

- **Section 2 — Postman:** The negative transfer amount case remains unverified. Repeated login attempts also returned inconsistent results in the demo.
- **Section 4 — Playwright:** The submitted screenshot shows the original transfer run. The test stopped during Savings account setup, before the transfer was submitted. Once account setup is stable, I would verify the transfer and both balance changes.
- **Section 5 — Security and failure scenarios:** The offline transfer test was inconclusive. I would repeat it with a controlled connection interruption while the request is pending.
- **Sections 3 and 8 — Appium and database validation:** I’m still building hands-on experience with Appium and SQL-based ledger validation, so I focused this submission on the sections I could complete and explain confidently.
- **Section 9 — k6 performance testing:** I did not start the load test. Setup stopped at registration, so I left this section out of my submission.
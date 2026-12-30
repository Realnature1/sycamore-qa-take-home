# Section 4 — ParaBank Web Automation

This project uses Playwright Test and Chromium to test the ParaBank demo site with synthetic data.

## Run the tests

From the `04-Playwright` folder, install the dependencies and Chromium, then run the tests:

```bash
npm ci
npx playwright install chromium
npx playwright test --headed
```

To open the saved HTML report:

```bash
npx playwright show-report playwright-report
```

## Observed results

| Test | Result | Observation |
| --- | --- | --- |
| Register a new user | Passed | ParaBank created the demo account. |
| Log in with an incorrect password | Failed | ParaBank opened Accounts Overview without showing the expected login error. |
| Open a Savings account | Failed | ParaBank displayed an internal error during account creation. |
| Transfer funds and verify balances | Blocked | Savings account setup failed before the transfer could be submitted. |

## Evidence

The [HTML report screenshot](evidence/playwright-transfer-report.png) shows the original transfer-only run. Playwright marked the test as failed because its Savings account setup did not complete. I later reran the full suite.

The shared ParaBank demo can reset its data, so results may vary between runs.
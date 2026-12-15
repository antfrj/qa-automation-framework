# qa-automation-framework

US-001 sets up Playwright Test and strict TypeScript for Chromium with one worker.
The smoke test renders inline HTML with `page.setContent()` and checks that a
heading is visible. It needs no running application or external website.

Application scenarios, Page Objects, REST API tests and clients, and CI/CD are outside this release.

## Installation

Use Node.js 22 LTS and npm. From the repository root, run

```sh
npm ci
npx playwright install chromium
```

## Running checks

| Command | Purpose |
| --- | --- |
| `npm test` | Run the smoke test headlessly |
| `npm run test:headed` | Run with a visible Chromium window |
| `npm run typecheck` | Check the configuration and tests without emitting JavaScript |
| `npm run report` | Open the latest HTML report after a test run |

Each run writes `playwright-report/index.html`. Failed tests keep screenshots
and traces under `test-results/`. Review these files for sensitive data before sharing.
Keep local environment values in `.env` and browser authentication state in
`playwright/.auth/`. Git ignores these paths.

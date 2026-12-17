# pw-practice

A Playwright + TypeScript practice framework, built against saucedemo.com.
Its partner repo, pw-selenium, runs the same tests in Selenium/Java.

## What's in it
- Page objects in `Pages/`
- Custom fixtures in `fixtures/index.ts`, all four kinds:
  - `loginPage`, `inventoryPage` – test fixtures that hand each test a ready page object
  - `validUser` – an option fixture, overridden with `test.use` for the locked-out user
  - `consoleLog` – an auto fixture that attaches browser console errors to the report
  - `runId` – a worker fixture, created once per worker
- Log in once: `auth.setup.ts` saves the session to storageState; browser projects depend on it
- API tests in their own `api` project (`api-tests/`), using the `request` fixture, no browser
- Chromium, Firefox and WebKit projects; trace, screenshot and video kept on failure
- GitHub Actions runs the suite on every push
- `.mcp.json` sets up the Playwright MCP server for VS Code agent mode

## Run
npm install
npx playwright install
npm test                       # all tests
npm test -- --project=api      # API tests only
npm run test:smoke             # @smoke tests
npm run test:ui                # UI mode
npm run report                 # open the HTML report

Needs Node 22 or later.

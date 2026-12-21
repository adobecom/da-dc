# DC x Milo

[![codecov](https://codecov.io/github/adobecom/dc/graph/badge.svg)](https://codecov.io/github/adobecom/dc)

## Developing
1. Install the [AEM CLI](https://github.com/adobe/helix-cli): `sudo npm install -g @adobe/aem-cli`
1. Run `aem up` this repo's folder. (opens your browser at `http://localhost:3000`)
1. Open this repo's folder in your favorite editor and start coding.

## Testing

Run both Web Test Runner and Jest unit tests
```
npm run test
```
Run Web Test Runner unit tests
```
npm run wtr
```
Run Jest unit tests
```
npm run jest
```
Debug Web Test Runner unit tests
```
npm run wtr:watch
```
Debug Jest unit tests
```
npm run jest:watch
```
To run E2E tests, see [README](./test/e2e/README.md) in `/test/e2e`

### Nala (Playwright) tests

Nala lives under `nala/` and is invoked with `npm run nala` (see `nala/utils/nala.run.js`). One-time setup:

```bash
npm install
npx playwright install
```

The first argument is the **environment** (base URL). Tests use Playwright’s `baseURL` and `/tools/...` paths, so the host must **not** end with `/` (the runner normalizes this). Direct Playwright runs default to `https://acrobat.adobe.com`; `PR_BRANCH_LIVE_URL` and `LOCAL_TEST_LIVE_URL` override this.

| Environment | Command | Base URL (this repo) |
|---------------|---------|----------------------|
| **prod** | `npm run nala prod` | `https://acrobat.adobe.com` |
| **stage** | `npm run nala stage` | `https://stage.acrobat.adobe.com` |
| **main** (AEM preview) | `npm run nala main` | `https://main--da-dc--adobecom.aem.live` |
| **local** | `npm run nala local` | `http://localhost:3000` (run `aem up` first) |
| **Feature branch** (AEM preview) | `npm run nala <branch>` | `https://<branch>--da-dc--adobecom.aem.live` |

Examples:

```bash
# All desktop Nala tests on production (default project: da-dc-live-chromium)
npm run nala prod

# Stage
npm run nala stage

# AEM preview for branch `automation-testing` (hostname uses the same string)
npm run nala automation-testing

# Fork or different GitHub org (repo slug still da-dc unless you pass repo=)
npm run nala my-feature owner=otherorg

# One file, headed browser (UI mode), Firefox project
npm run nala stage nala/verbs/tools/tools.test.js mode=ui browser=firefox

# Filter by Playwright tag / annotation
npm run nala main -g=@smoke
```

Optional environment variables:

- **`LOCAL_TEST_LIVE_URL`** — Overrides the resolved base URL when set (useful for a one-off URL). Do not add a trailing slash.
- **`UNITY_LIBS`** — Appended to navigations in Unity verb tests (e.g. `?unitylibs=...`). Leave unset if you do not need it.

More options: `npm run nala help`.

#### Acrobat `/tools` pages

See [the plain-language coverage document and latest test results](nala/TEST-COVERAGE.md)
for a page-by-page checklist and the limits of the coverage percentages.

`nala/verbs/tools/` uses the same co-located spec, test, and page-object structure
for JPG to PDF, paraphrase, AI rewriter, AI reworder, AI sentence rewriter,
AI paragraph rewriter, and AI writing assistant. These pages live on
`acrobat.adobe.com`, the default Playwright and Nala production host.
Run the suite with the existing Playwright configuration:

```bash
npx playwright test nala/verbs/tools/tools.test.js --project=da-dc-live-chromium
```

Filter with `--grep @smoke`, `--grep @regression`, or a page tag such as
`--grep @paraphrase`. To test a deployment serving the same `/tools` paths,
replace `LOCAL_TEST_LIVE_URL` with its origin.

The smoke tests check each page's heading, tool controls, and FAQ expansion and
collapse using element selectors rather than localized copy. For locale-prefixed
paths, include the locale in `LOCAL_TEST_LIVE_URL` (without a trailing slash).
Each page has one main scenario combining content, controls, and FAQ checks with
text entry/reset and rewriting, or opening/canceling the JPG file picker and
converting `nala/assets/tools-conversion.jpg` to a downloadable PDF.
Writing pages also check sample-text insertion/reset and opening/closing the
writing-style, format, and length menus.
Each writing page has a second scenario for uploading a synthetic PDF
(`nala/assets/tools-rewrite.pdf`) and rewriting its text. Rewrite checks only
verify that the Original and Final panels are visible, without waiting for
generated text or asserting state attributes, exact copy, layout, or loading screens.
The list reporter prints each scenario's result. Chromium uses the newer
headless mode, matching the
full browser used by `mode=ui` (which the Nala runner maps to `--headed`).
Failed runs retain a Playwright trace in `test-results/`.
Filter the writing scenarios with
`--grep @rewrite`, `--grep @text-input`, or `--grep @pdf-input`.
These cases submit text and upload the synthetic PDF to the selected environment.
The JPG scenario uploads a synthetic image and verifies the downloaded file has
a PDF filename and PDF content. The tests do not authenticate or check
post-rewrite editing/export behavior.

Mobile has one page-only scenario per page, separate from the desktop journeys.
It checks header/navigation-button visibility, instructions and benefits,
every FAQ, related-tool accordion groups, footer links, and whether page
sections fit the screen. It does not interact with the marquee widget,
upload files, rewrite text, or convert files. Regional cookie banners are
dismissed before interacting with the page. Global navigation and footer
components belong to another team, so their checks are visibility-only.

JPG to PDF also checks its instructional video: clicking the poster opens the
player, playback advances beyond 0.25 seconds while not paused, and closing the
player stops it. Video playback runs **only in WebKit**, as bundled Chromium
lacks the required codec. Chromium reports that video step as skipped while
running the rest of the scenario. No accessibility or keyboard checks are added.

All seven pages also check the review section and its five rating controls.
**Only stage** submits a five-star review with `nice product`, verifies the
staging API accepts it, refreshes the page, and checks that five stars remain
selected and another review cannot be entered in the same browser context.
Submission requires `https://rnr-stage.adobe.io/v1`; production review POSTs
are blocked defensively. Production and preview runs skip submission, but still
check the review controls. This is a browser-local repeat-review lock, not a
guarantee that the same person cannot review again from another browser.

```bash
# Seven page-only tests with Pixel 5 emulation
npm run nala prod nala/verbs/tools/tools.mobile.test.js project=mobile-chrome-pixel5

# The same seven tests with iPhone 12 / WebKit emulation
npm run nala prod nala/verbs/tools/tools.mobile.test.js project=mobile-safari-iPhone12

# Real reviews on the staging service, with refresh/persistence checks
npm run nala stage nala/verbs/tools/tools.mobile.test.js project=mobile-chrome-pixel5
npm run nala stage nala/verbs/tools/tools.mobile.test.js project=mobile-safari-iPhone12

# Desktop and both mobile projects in one report (27 separate results)
npx playwright test nala/verbs/tools --project=da-dc-live-chromium --project=mobile-chrome-pixel5 --project=mobile-safari-iPhone12
```

Desktop projects exclude mobile cases; mobile projects run only mobile cases.
These are browser/device emulations, not tests on physical phones.

On stage and production only, each main scenario also checks the page's internal
and external HTTP(S) links for HTTP 404 responses. Duplicate destinations are
checked once per worker, and GET confirms HEAD 404/method-not-supported responses.
Other HTTP statuses and network errors are recorded in a `link-check-results`
attachment but do not fail this 404-only check. This does not prove that an
access-blocked external page works. Local and branch-preview runs omit link checks.


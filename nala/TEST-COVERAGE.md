# Acrobat tools: what our automated tests check

This document describes the checks in everyday language. A "scenario" is one
visit to a page that follows a particular user journey.

The JPG to PDF page has one scenario. Each writing page has two: one for typing
text and one for uploading a PDF. There are 13 desktop scenarios across seven
pages, plus seven page-only mobile scenarios for each mobile browser project.

## Latest combined test report

| Item | Result |
| --- | --- |
| Run date | December 18, 2026 |
| Website | https://acrobat.adobe.com |
| Browsers | Desktop Chromium, Pixel 5 Chromium emulation, iPhone 12 WebKit emulation |
| Scenarios run | 27 |
| Passed | 27 |
| Failed | 0 |
| Skipped | 0 |
| Pass rate | **100%** |
| Total run time | About 2.3 minutes |

The run used real production services, without mocked responses or transport
workarounds. The PDF contains only synthetic sample text.

The [interactive HTML report](../test-html-results/index.html) shows individual
scenario results, their checks, and timings. It is generated locally and is not
committed to the repository. Each run replaces it; the latest report contains
all 27 desktop and mobile results.

To reproduce this report:

```bash
npx playwright test nala/verbs/tools --project=da-dc-live-chromium --project=mobile-chrome-pixel5 --project=mobile-safari-iPhone12
```

To view the HTML report:

```bash
npx playwright show-report test-html-results
```

## How much is covered?

| Measure | Covered | Percentage |
| --- | --- | --- |
| Requested pages that have automated tests | 7 of 7 | **100%** |
| Requested pages checked for opening, main controls, and the first FAQ | 7 of 7 | **100%** |
| Writing pages with a typed-text rewrite scenario | 6 of 6 | **100%** |
| Writing pages with a PDF-upload rewrite scenario | 6 of 6 | **100%** |
| JPG conversion journeys that upload an image and produce a downloadable PDF | 1 of 1 | **100%** |
| Requested pages checked for links returning HTTP 404 | 7 of 7 | **100%** |
| Requested pages with page-only mobile scenarios, in each mobile project | 7 of 7 | **100%** |
| Pages with an instructional video checked for playback in WebKit | 1 of 1 | **100%** |
| Requested pages checked for review-section visibility and five rating controls | 7 of 7 | **100%** |
| Requested pages checked for staging review submission and browser-local persistence | 7 of 7 | **100%** |

**These percentages do not mean that 100% of each page is tested.** They measure
the specific page and journey groups listed above. The 100% pass rate means
every scenario passed in this run, not that every feature works.

A reliable percentage for all features on an individual page cannot be given
yet: there is no agreed complete list of features and expected behaviors to
count against. The sections below describe exactly what is covered and what
is not, rather than assigning an unsupported whole-page percentage.

## Mobile checks on every page

The same page-only scenario runs on all seven pages listed below. The marquee
widget belongs to another team and is deliberately excluded from these mobile
checks.

- The page opens successfully at the expected address.
- The header and mobile navigation button are visible; navigation menus are not exercised because another team owns them.
- The instructions heading and an instruction step are visible after scrolling to them.
- The benefits section and its heading are visible after scrolling to them.
- Every frequently asked question opens, displays an answer, and closes.
- Every mobile related-tool group opens, displays a link, and closes.
- The footer and its privacy, terms, cookie-preferences, and personal-information links are visible.
- Instructions, benefits, FAQ, and related-tool sections fit within the screen width.
- On JPG to PDF in WebKit, the instructional video opens and actually starts playing; closing the player stops it.
- Every page shows its review section and five available rating controls.
- On stage only, a five-star review is submitted; refreshing preserves the selected stars and prevents another review in the same browser context.
- On stage and production, internal and external links receive the same 404-only check as desktop.
- A regional cookie banner is dismissed before page interactions; cookie-preferences dialogs themselves are not tested.

### Latest mobile results

The combined run used https://acrobat.adobe.com with real responses and no mocks.

| Project | Scenarios | Passed | Failed | Pass rate |
| --- | --- | --- | --- | --- |
| Chromium / Pixel 5 emulation | 7 | 7 | 0 | **100%** |
| WebKit / iPhone 12 emulation | 7 | 7 | 0 | **100%** |

These are mobile browser emulations, not physical Android or iPhone devices.
Desktop discovery remains 13 scenarios; each mobile project discovers only
its seven page-only scenarios. JavaScript lint and whitespace checks passed.

Run each mobile project:

```bash
npm run nala prod nala/verbs/tools/tools.mobile.test.js project=mobile-chrome-pixel5
npm run nala prod nala/verbs/tools/tools.mobile.test.js project=mobile-safari-iPhone12
```

To generate one HTML report with desktop and both mobile projects:

```bash
npx playwright test nala/verbs/tools --project=da-dc-live-chromium --project=mobile-chrome-pixel5 --project=mobile-safari-iPhone12
```

That combined command passed all 27 scenarios. The JPG video step was skipped
in the two Chromium projects and passed in WebKit; no entire scenarios were
skipped. The 21 live review-submission steps were also skipped on production;
review controls were still checked. JavaScript lint (`npx eslint nala/verbs/tools/*.js`) and whitespace
validation (`git diff --check`) also passed.

## Reviews on every page

All seven pages currently have the review section. Its checks run in the main
desktop scenario and each mobile scenario, not the separate PDF-input scenario.

- The review section, its heading, and five available star controls are visible.
- On stage, five stars are selected and the comment `nice product` is entered.
- The staging review API accepts the submission; seeing the page's thank-you message alone is not treated as proof of saving.
- The page is refreshed in the same browser context.
- The five-star rating remains selected and all five stars remain highlighted.
- Rating controls are disabled, and the comment field and submit button are hidden, preventing another review through the UI.
- Submission requires both the stage website and `https://rnr-stage.adobe.io/v1`. Requests that attempt to POST to the production review service are blocked.
- Production and preview runs check the section but skip submission, so they do not publish synthetic reviews.
- The duplicate-review lock is stored in browser local storage. Clearing browser data or using another browser is outside this test's guarantee.

### Latest staging review results

Both runs used https://stage.acrobat.adobe.com and the real staging review
service, without mocked responses.

| Project | Passed | Failed | Run time |
| --- | --- | --- | --- |
| Chromium / Pixel 5 emulation | 7 of 7 | 0 | 47.1 seconds |
| WebKit / iPhone 12 emulation | 7 of 7 | 0 | 47.2 seconds |

```bash
npm run nala stage nala/verbs/tools/tools.mobile.test.js project=mobile-chrome-pixel5
npm run nala stage nala/verbs/tools/tools.mobile.test.js project=mobile-safari-iPhone12
```

These 14 staging scenarios ran separately from the 27-scenario production run.
The latest local HTML report contains the production results. Desktop uses the
same review helper; live staging validation above was performed in the two
mobile projects, not a full desktop staging run.

## Instructional video

Only JPG to PDF currently has an instructional video among these seven pages.

- Clicking its poster opens the video player.
- The player is visible and its playback position advances beyond 0.25 seconds while not paused.
- Closing the player hides it and pauses the video.
- This check runs only in WebKit, by agreement. Bundled Chromium lacks the required codec; it skips only this step, not the rest of the page scenario.
- The check confirms playback starts, not that the whole video finishes, has correct audio/captions, or plays without later interruptions.

Global navigation and footer checks remain visibility-only because another
team owns those components. Accessibility and keyboard checks are deliberately
not included.

## JPG to PDF

Page: https://acrobat.adobe.com/tools/jpg-to-pdf  
Latest result: **1 scenario passed out of 1**.

- The page opens successfully at the expected website and page address.
- The main heading and the area describing the tool are visible.
- The file-selection button is visible and available to use.
- The first frequently asked question opens, displays its answer, and closes.
- Clicking the file-selection button opens the computer's file picker.
- The picker is connected to a file-upload field that allows JPG images.
- Canceling the picker leaves the file-selection button visible.
- The browser remains on the same tool page, even if the website adds settings to the address.
- A synthetic JPG (`nala/assets/tools-conversion.jpg`) is uploaded for conversion.
- The completed conversion offers a download, and downloading finishes successfully.
- The downloaded filename ends in `.pdf`, and the file content identifies it as a PDF.
- The converted PDF is attached to the test report.
- In WebKit, the instructional video opens, starts playing, and stops when closed.
- On stage and production, the page's internal and external web links are checked for "page not found" responses.

## Paraphrase

Page: https://acrobat.adobe.com/tools/paraphrase  
Latest result: **2 scenarios passed out of 2**.

- The page opens successfully at the expected address and shows its main heading.
- The text box is visible and can be edited.
- The Rewrite button is visible; the upload button is visible and available to use.
- The writing-style, format, and length controls are visible and available to use.
- Each settings menu opens, shows an option, and closes with the Escape key.
- The sample-text button inserts text and can clear that sample again.
- On stage and production, internal and external web links are checked for "page not found" responses.
- The first frequently asked question opens, shows its answer, and closes.
- Typed sample text appears in the text box, and Rewrite becomes available.
- Clearing the text removes the sample and restores the empty editor; a new draft can then be entered.
- Clicking Rewrite displays both the Original and Final panels.
- In the separate PDF scenario, a sample PDF is selected and text appears in the editor after import.
- Clicking Rewrite after the PDF import displays both the Original and Final panels.

## AI rewriter

Page: https://acrobat.adobe.com/tools/ai-rewriter  
Latest result: **2 scenarios passed out of 2**.

- The page opens successfully at the expected address and shows its main heading.
- The text box is visible and can be edited.
- The Rewrite button is visible; the upload button is visible and available to use.
- The writing-style, format, and length controls are visible and available to use.
- Each settings menu opens, shows an option, and closes with the Escape key.
- The sample-text button inserts text and can clear that sample again.
- On stage and production, internal and external web links are checked for "page not found" responses.
- The first frequently asked question opens, shows its answer, and closes.
- Typed sample text appears in the text box, and Rewrite becomes available.
- Clearing the text removes the sample and restores the empty editor; a new draft can then be entered.
- Clicking Rewrite displays both the Original and Final panels.
- In the separate PDF scenario, a sample PDF is selected and text appears in the editor after import.
- Clicking Rewrite after the PDF import displays both the Original and Final panels.

## AI reworder

Page: https://acrobat.adobe.com/tools/ai-reworder  
Latest result: **2 scenarios passed out of 2**.

- The page opens successfully at the expected address and shows its main heading.
- The text box is visible and can be edited.
- The Rewrite button is visible; the upload button is visible and available to use.
- The writing-style, format, and length controls are visible and available to use.
- Each settings menu opens, shows an option, and closes with the Escape key.
- The sample-text button inserts text and can clear that sample again.
- On stage and production, internal and external web links are checked for "page not found" responses.
- The first frequently asked question opens, shows its answer, and closes.
- Typed sample text appears in the text box, and Rewrite becomes available.
- Clearing the text removes the sample and restores the empty editor; a new draft can then be entered.
- Clicking Rewrite displays both the Original and Final panels.
- In the separate PDF scenario, a sample PDF is selected and text appears in the editor after import.
- Clicking Rewrite after the PDF import displays both the Original and Final panels.

## AI sentence rewriter

Page: https://acrobat.adobe.com/tools/ai-sentence-rewriter  
Latest result: **2 scenarios passed out of 2**.

- The page opens successfully at the expected address and shows its main heading.
- The text box is visible and can be edited.
- The Rewrite button is visible; the upload button is visible and available to use.
- The writing-style, format, and length controls are visible and available to use.
- Each settings menu opens, shows an option, and closes with the Escape key.
- The sample-text button inserts text and can clear that sample again.
- On stage and production, internal and external web links are checked for "page not found" responses.
- The first frequently asked question opens, shows its answer, and closes.
- Typed sample text appears in the text box, and Rewrite becomes available.
- Clearing the text removes the sample and restores the empty editor; a new draft can then be entered.
- Clicking Rewrite displays both the Original and Final panels.
- In the separate PDF scenario, a sample PDF is selected and text appears in the editor after import.
- Clicking Rewrite after the PDF import displays both the Original and Final panels.

## AI paragraph rewriter

Page: https://acrobat.adobe.com/tools/ai-paragraph-rewriter  
Latest result: **2 scenarios passed out of 2**.

- The page opens successfully at the expected address and shows its main heading.
- The text box is visible and can be edited.
- The Rewrite button is visible; the upload button is visible and available to use.
- The writing-style, format, and length controls are visible and available to use.
- Each settings menu opens, shows an option, and closes with the Escape key.
- The sample-text button inserts text and can clear that sample again.
- On stage and production, internal and external web links are checked for "page not found" responses.
- The first frequently asked question opens, shows its answer, and closes.
- Typed sample text appears in the text box, and Rewrite becomes available.
- Clearing the text removes the sample and restores the empty editor; a new draft can then be entered.
- Clicking Rewrite displays both the Original and Final panels.
- In the separate PDF scenario, a sample PDF is selected and text appears in the editor after import.
- Clicking Rewrite after the PDF import displays both the Original and Final panels.

## AI writing assistant

Page: https://acrobat.adobe.com/tools/ai-writing-assistant  
Latest result: **2 scenarios passed out of 2**.

- The page opens successfully at the expected address and shows its main heading.
- The text box is visible and can be edited.
- The Rewrite button is visible; the upload button is visible and available to use.
- The writing-style, format, and length controls are visible and available to use.
- Each settings menu opens, shows an option, and closes with the Escape key.
- The sample-text button inserts text and can clear that sample again.
- On stage and production, internal and external web links are checked for "page not found" responses.
- The first frequently asked question opens, shows its answer, and closes.
- Typed sample text appears in the text box, and Rewrite becomes available.
- Clearing the text removes the sample and restores the empty editor; a new draft can then be entered.
- Clicking Rewrite displays both the Original and Final panels.
- In the separate PDF scenario, a sample PDF is selected and text appears in the editor after import.
- Clicking Rewrite after the PDF import displays both the Original and Final panels.

## Link checking

- This runs only on the stage and production websites, before conversion or rewriting.
- Internal and external HTTP(S) links are included, even when they are in menus.
- Repeated destinations are checked once per test worker. Email, telephone, script, and same-page action links are not crawled.
- A "page not found" response (HTTP 404) fails the scenario.
- A GET request confirms a HEAD 404 response, so a server that does not support HEAD does not cause a false failure.
- Access-blocked responses, other HTTP errors, and network failures are recorded in the report's `link-check-results` attachment, but do not fail the check.
- This policy checks for 404s; it is not a guarantee that every external website is available or that every linked feature works.

## Independent pre-conversion audit

A subagent opened all six writing pages on production and reviewed only the
experience before rewriting. It found shared controls and behavior across the
pages, with differences mainly in headings and instructional text.

- Sample-text insertion/reset was missing; it is now checked.
- Opening and closing the settings menus was missing; it is now checked.
- Selecting and resetting individual settings options remains a useful follow-up.
- Empty-input submission and its validation feedback remain untested. The audit observed an enabled Rewrite button with empty input, so tests should not assume that button must be disabled.
- Mobile header/navigation-button visibility, content, FAQs, related-tool groups, footer-link visibility, and section width are now checked. Mobile upload/customize controls remain excluded because they belong to the marquee widget.
- Help/legal link destinations now have a 404 check; their interactive dialogs are not tested.

The audit deliberately excluded post-rewrite editing, output quality, copying,
exporting, signing in, saving, and payment flows owned by the other team.

## Merge confidence and important limits

This suite is a production desktop journey and mobile page smoke/regression
gate for the listed checks. Passing it gives evidence that those journeys work, but cannot
guarantee that every page feature is safe. The other team's post-rewrite suite
and the remaining pre-conversion checks still matter.

- Seeing the Original and Final panels does not confirm that generation has finished or that either panel contains the correct text.
- The tests do not judge the quality, accuracy, grammar, or meaning of AI-generated writing.
- Writing-style, format, and length menus are opened and closed, but their options are not selected or checked for their effect on results.
- Desktop tests check the first frequently asked question; mobile tests check every question.
- Copying rewritten results, exporting rewritten text, signing in, saving work, and buying a subscription are not tested. PDF download is tested only for the explicitly requested JPG conversion.
- The PDF journey uses one valid, small PDF. Other document formats, scanned PDFs, large files, invalid files, and upload errors are not tested.
- The JPG journey uses one valid image; multi-file conversion, other image formats, image quality, and conversion errors are not tested.
- Header/footer visibility and mobile related-tool accordion interactions are checked. Navigation menus and footer dialogs are outside the team's ownership scope. Actual related-link navigation, full video playback/audio/captions, and detailed visual-design checks remain untested. Accessibility and keyboard checks are excluded by request.
- The checks avoid fixed English page copy. Validation confirms production desktop Chromium and mobile Chromium/WebKit emulation, plus staging mobile review flows, in the default locale. Other locales, physical phones, desktop Firefox/WebKit, and full desktop staging journeys remain unvalidated.

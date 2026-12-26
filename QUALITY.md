# Quality acceptance

## Phase 13 — Visual QA

Source checks cover viewport declarations, responsive grid rules, gutters,
mobile navigation and local table scrolling. The user-provided Pixel 10
screenshots showed horizontal clipping at 412px. Viewport constraints and an
optional local diagnostic panel were added. Visual confirmation of the
latest change remains open.

Open `dashboards.html?layout-check` and expand **Layout diagnostics** to
inspect viewport dimensions and overflowing elements. The panel contains
local measurements only. The browser automation policy blocked access to the
local file during review.

Check 320, 375, 412, 768, 900, 1024, 1280, 1440, 1920 and 2560px.
Check light and dark themes, long labels, chart legends, table scrolling,
toolbar alignment, sidebar, search, account actions and export. Record
screenshots and the browser version for each failure and retest.

## Phase 14 — Accessibility

Automated checks calculate contrast for selected semantic color pairs in
both themes. They check the dashboard's named search trigger and mobile
navigation focus handling. Native dialogs provide modal focus containment.
These checks do not establish full WCAG conformance.

In the Studio and host application, use only the keyboard to traverse
navigation, open and close dialogs with Escape, select search results with
arrow keys and Enter, and return focus to the trigger. Check visible focus,
200% zoom, reduced motion and text at narrow widths. With NVDA or VoiceOver,
verify landmarks, dialog names, form errors, table headers and status
announcements. Record results and remaining defects.

## Phase 15 — Distribution

The local release command builds a versioned archive and checksum. Verify
installation in the target Laravel application's actual dependency and
authorization context. No package has been published to a registry.

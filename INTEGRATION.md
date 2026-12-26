# Responsive QA and Laravel integration

## Verification status

The source checks cover viewport declarations on every Studio HTML page, shared
gutters, dashboard container breakpoints, widget spans and mobile navigation
rules. They also run the existing chart and foundation tests.

```sh
node --test design-system/shared/*.test.mjs
```

These tests cover source and logic. The isolated build harness below also
checks TypeScript, compiled Tailwind CSS and Laravel rendering. Rendered
screenshots, keyboard behavior and contrast still need visual acceptance.
The local file preview was blocked by the browser access policy during review.

## Reproduce the isolated build

From `design-system/` run

```sh
npm ci
npm test
npm run build
```

The build type-checks the React library and Inertia example, compiles minified
CSS to `dist/design-system.css`, and checks key compiled selectors.

From `design-system/validation/laravel/` run

```sh
composer install --no-scripts --no-plugins
php check.php
```

The harness uses Laravel 13, Livewire 3 and Inertia Laravel 2. It renders the
Blade dashboard with CSRF, compiles and lints all Blade components, checks an
Inertia response, and mounts the sample Livewire component. The harness uses
sample data and local temporary storage under its own directory.

## Visual acceptance checklist

Check the Studio pages and the integrated application at 320, 375, 768, 900,
1024, 1280, 1440, 1920 and 2560 CSS pixels.

- Check page gutters, alignment with the toolbar, and the centered maximum width.
- Verify navigation opens and closes and account actions remain reachable.
- Check metric and chart wrapping, legends, table scrolling and long labels.
- Open search with the trigger and keyboard shortcut, navigate results, then
  close with Escape and verify focus returns to the trigger.
- Repeat in dark mode and with reduced motion enabled. Check keyboard focus,
  contrast, zoom at 200%, and narrow windows with the sidebar open.
- Check the integrated dashboard at available content widths around 40rem and
  72rem. The widget grid uses container queries after sidebar space is taken.

Record any failures before marking visual acceptance complete.

## Shared files

Keep the design-system directory structure together. In particular, React
chart and import components reference files in `shared/`. Copy
`foundation.css`, `tokens.css`, `react/`, `shared/` and `alpine/` as needed.
Import `tokens.css` from the host CSS entry point using the appropriate relative
path. Its source declarations scan the adjacent React and Blade directories.
If you copy Blade components into `resources/views/components`, ensure the
host's Tailwind source scanning includes that directory.

## Inertia and React

See `examples/inertia/DashboardPage.tsx` for a page using the shared shell,
metrics, search, account menu and insights. Adjust the relative import when
placing the page in the host's Inertia pages directory. The host needs React,
TypeScript, Inertia React and Tailwind CSS 4.

Supply the page props from an authenticated controller. Navigation and search
URLs must be trusted application routes the current user is authorized to
access. Supply a logout account item with key `logout` and no `href`, and
`logoutUrl` pointing to the host's CSRF-protected POST logout endpoint.
The example uses Inertia's router to submit that action.

## Blade, Livewire and Alpine

Copy `blade/*` into `resources/views/components/` or register the components
under the host's chosen namespace. See `examples/blade/dashboard.blade.php`
for the corresponding view. Render it with the same authorized data and a
CSRF-protected POST logout URL. Configure the host's Livewire form and data
actions using its own validation and authorization.

Register `dsSearchPalette` with the Alpine instance used by the host before
Alpine starts. The provider is in `alpine/search-palette.js`. Avoid loading a
second Alpine instance when Livewire already supplies one. The provider emits
`search-select`; the example resolves the selected ID against server-supplied
destinations. Account actions emit `account-action`.

For a reactive Livewire example, copy `examples/livewire/WorkspaceOverview.php`
to `app/Livewire/` and `workspace-overview.blade.php` to
`resources/views/livewire/`. Render it with `<livewire:workspace-overview />`
inside the dashboard shell. The example uses sample values. Replace them with
authorized queries in the host.

## Host build gate

Run the host's frontend build and TypeScript checks, then render the Blade view
and exercise Livewire actions in the host test suite. Verify the installed
Laravel, Livewire and frontend dependency versions against the host's lockfiles.
Test authorization and logout through the host routes. These examples do not
create routes, install dependencies or configure authentication.

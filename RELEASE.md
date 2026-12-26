# Design System Studio 1.0.0

## Build a local release

From the design-system directory run `npm ci` followed by
`npm run release:pack`. The command runs tests, type-checks React,
compiles Tailwind and creates a versioned tarball and SHA-256 checksum in
`releases/`. The package is not published to npm automatically.

## Install

Install the tarball in the Laravel frontend project using
`npm install /path/to/design-system-studio-ui-1.0.0.tgz`.
React 19 and Tailwind CSS 4 are optional peer dependencies for the corresponding integrations. Inertia is needed for the
Inertia example. Copy the Blade components from the installed package's
`blade/` directory into `resources/views/components/` and register the
Alpine search provider with the host's Alpine instance.

Import React components from `@design-system-studio/ui/react`. For
precompiled styles, import `@design-system-studio/ui/styles.css` in the
frontend entry point. For theme customization, import
`@design-system-studio/ui/tailwind.css` in the host Tailwind entry point
instead. Configure the host's Tailwind source scanning for copied Blade
components. See [INTEGRATION.md](INTEGRATION.md) for data and action contracts.

## Release checks

- Run the isolated Laravel validation described in INTEGRATION.md.
- Verify the checksum before transferring the archive.
- Run the host frontend build and its authorization and CSRF tests.
- Complete the visual and assistive technology checks in
  [QUALITY.md](QUALITY.md) before production acceptance.

Increment the version in package.json and update the lockfile when releasing
changes. Keep previous archives and their checksums for rollback.

# Codeworks Design System Studio

Modern, reusable UI components and design tokens for any backend.

## Install

```sh
npm install github:teejaybond/codeworks-design-system-studio#main
```

## Quick start

**React / Inertia**

```tsx
import '@design-system-studio/ui/styles.css';
import { Button, Badge } from '@design-system-studio/ui/react';

export function Example() {
  return <><Button>Save</Button><Badge tone="success">Active</Badge></>;
}
```

**HTML / Vue / Svelte / Angular**

```js
import '@design-system-studio/ui/tokens.css';
import '@design-system-studio/ui/portable.css';
```

Use `class="ds-button ds-primary"` on a native button. Vue, Svelte and
Angular include starter Button and Badge wrappers.

**Laravel Blade / Livewire**

Copy the package's `blade/` components into `resources/views/components/`
and import `@design-system-studio/ui/styles.css`. See the Laravel guide
for Alpine setup.

## Documentation

- [Portable setup](PORTABLE.md)
- [Laravel integration](INTEGRATION.md)
- [Component reference](COMPONENTS.md)
- [Quality checks](QUALITY.md) · [Release guide](RELEASE.md)

## Development

```sh
npm ci
npm test
npm run build
```

Vue, Svelte and Angular wrappers cover Button and Badge and still need
validation in host applications.

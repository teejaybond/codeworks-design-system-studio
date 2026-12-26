# Framework-independent integration

The backend can be anything. Choose the frontend integration that fits your app.

## HTML and CSS

Load `foundation.css` followed by `portable/components.css` from the package.
These files require no Tailwind compiler or JavaScript framework. Use
`ds-button ds-primary`, `ds-badge ds-badge-success`, `ds-card`,
`ds-alert ds-alert-warning`, and `ds-control` on native elements.
See `portable/example.html` for a complete example. Serve it through a local
HTTP server to enable the JavaScript module.

With npm, import the styles in your application entry point.

```js
import '@design-system-studio/ui/tokens.css';
import '@design-system-studio/ui/portable.css';
import { bindDialogs } from '@design-system-studio/ui/portable.js';
const cleanup = bindDialogs();
// Call cleanup() when unmounting the application.
```

Use `data-ds-open="dialog-id"` on a button and `data-ds-close` on a
button inside a native `<dialog>`. Give the dialog an accessible name.
Set `data-theme="dark"` on the document or a containing element for dark tokens.

## Vue 3

Import the source components with a Vue-enabled bundler.

```vue
<script setup lang="ts">
import StudioButton from '@design-system-studio/ui/vue/StudioButton.vue';
import StudioBadge from '@design-system-studio/ui/vue/StudioBadge.vue';
const save = () => console.log('Save');
</script>
<template>
  <StudioButton variant="primary" @click="save">Save</StudioButton>
  <StudioBadge tone="success">Active</StudioBadge>
</template>
```

Replace the sample `save` handler with your application logic. Load the portable styles once.

## Svelte 5

```svelte
<script lang="ts">
  import StudioButton from '@design-system-studio/ui/svelte/StudioButton.svelte';
  import StudioBadge from '@design-system-studio/ui/svelte/StudioBadge.svelte';
</script>
<StudioButton onclick={() => console.log('Save')}>Save</StudioButton>
<StudioBadge tone="success">Active</StudioBadge>
```

## Angular

Import the standalone components into your Angular component's `imports`
from `@design-system-studio/ui/angular`. Use
`<studio-button (click)="save()">Save</studio-button>` and
`<studio-badge tone="success">Active</studio-badge>`.
Load the portable styles in the global stylesheet.

Vue, Svelte and Angular currently provide button and badge wrappers. Other
patterns can use the portable CSS and native markup. The wrappers require the
respective framework compiler and have not been validated in full host apps.

## React and Laravel

React components remain available through `@design-system-studio/ui/react`
with `styles.css` for the compiled Tailwind styles. Inertia is only required
for the Inertia example. Blade and Alpine setup remains in
[INTEGRATION.md](INTEGRATION.md).

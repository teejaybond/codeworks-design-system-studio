# Codeworks Design System Studio

Reusable design tokens and modern UI components for any backend.

## Supported integrations

| Frontend | Setup |
| --- | --- |
| React 19 / Inertia | React component library and compiled Tailwind CSS |
| Laravel Blade / Livewire / Alpine | Blade components and Alpine search provider |
| Vue 3 | Button and Badge source components |
| Svelte 5 | Button and Badge source components |
| Angular | Standalone Button and Badge components |
| HTML / CSS | Framework-independent styles and native dialog helper |

Vue, Svelte and Angular wrappers are an initial set. Validate them in your
host application before production use.

## Install

Install the current GitHub branch in your frontend project with Node.js and npm.

```sh
npm install github:teejaybond/codeworks-design-system-studio#main
```

For a reproducible build, pin a commit SHA in place of `main`. The
`v1.0.0` tag contains the earlier Laravel and React release and does not
include the portable adapters.

### HTML, Vue, Svelte or Angular

Import the shared tokens and portable component styles once in your app's
global CSS or JavaScript entry point.

```js
import '@design-system-studio/ui/tokens.css';
import '@design-system-studio/ui/portable.css';
```

For native HTML, use classes such as `ds-button ds-primary` and
`ds-badge ds-badge-success`. For Vue, Svelte and Angular, see working
import examples and dialog setup in [PORTABLE.md](PORTABLE.md).

### React or Inertia

Install React 19 and React DOM 19 in your host app if they are not present.
Import the compiled stylesheet and components in your frontend.

```tsx
import '@design-system-studio/ui/styles.css';
import { Button, Badge } from '@design-system-studio/ui/react';

export function Example() {
  return <><Button>Save</Button><Badge tone="success">Active</Badge></>;
}
```

Use your host's existing Inertia navigation and form handling where needed.
Tailwind CSS 4 is needed only if you choose the Tailwind source integration.

### Laravel Blade and Livewire

Copy the installed package's `blade/` components into
`resources/views/components/`. Register the Alpine search provider with
your host's Alpine instance as described in [INTEGRATION.md](INTEGRATION.md).
Import the compiled stylesheet in your frontend entry point.

## More setup

- [Portable integrations](PORTABLE.md) covers framework imports and native dialogs.
- [Laravel integration](INTEGRATION.md) covers Blade and Alpine contracts.
- [Release instructions](RELEASE.md) and [quality checks](QUALITY.md) cover validation.

## Develop

Run `npm ci`, `npm test` and `npm run build` in this directory.
The Laravel validation harness is in `validation/laravel/`.

## Visual direction

The shared refresh uses an iris accent, cool slate surfaces, restrained elevation and compact typography. `tokens.css` contains application styles. `studio-theme.css` styles the standalone Studio alongside `studio.css`.

## Tailwind CSS 4

Import `tokens.css` from your application's CSS entry point. It imports Tailwind and defines the shared theme and component classes. Ensure Tailwind scans the directories containing your React and Blade components using `@source` when they are outside automatically detected paths.

## Inertia and React

Copy `react/` into your application's component directory. Import Button, Card and TextInput from those files. Use your existing Inertia form state and validation errors with TextInput.

## Blade and Livewire

Copy `blade/` into `resources/views/components/`. Use `<x-button>`, `<x-card>` and `<x-text-input id="name" label="Name" wire:model="name" />`. Pass validation messages through the error prop. Blade forwards component attributes to the underlying elements.

## Preview

Open `preview.html` in a browser for the studio overview. Navigate to the separate Colors & typography, Shape & spacing, Icons & motion, Actions, Surfaces and Status pages. Keep the HTML files and `studio.css` together. The studio remembers the selected theme when browser storage is available.

The studio uses its own CSS and illustrative examples. The application components use the shared Tailwind stylesheet.

## Customization

The library also includes Badge, Alert and Checkbox components. Import React components from `react/index.ts` or use `<x-badge>`, `<x-alert tone="error">` and `<x-checkbox>` in Blade.

Change theme values in `tokens.css` to adapt the palette, typeface and corner radii. Keep semantic names consistent across both stacks. The font stack uses Inter when installed and system fonts otherwise.

## Foundation reference

Set `data-theme="dark"` on the document element to activate dark tokens. Remove it or set it to `light` for the default theme. Theme selection and persistence belong to the host application. Apply the attribute early in the page load to avoid a theme flash.

Use semantic classes such as `bg-surface text-ink border-line` and `bg-canvas text-muted`. The brand shades serve filled actions and tinted surfaces. The dark theme changes the lighter brand shade for use on dark surfaces.

Spacing follows the Tailwind quarter rem scale. Use `gap-2` within compact controls, `gap-4` between related fields and `gap-6` between sections. Use `rounded-control` for inputs and `rounded-panel` for panels. Use `shadow-panel` and `shadow-overlay` for elevation.

Use the system sans stack with Inter when available. Reserve `text-3xl` and larger sizes for page headings. Standard body text is `text-base`. Use `text-sm` for supporting text.

Responsive layouts can use Tailwind's default breakpoints and the added `xs` breakpoint at 30rem. Start with the narrow layout. Motion variables `--ds-duration-fast`, `--ds-duration-normal` and `--ds-ease` provide shared timing and respect reduced motion preferences.

## Icons

The `icons/` directory contains 24 by 24 SVG outlines. Inline the SVG markup to inherit text color through `currentColor`. An SVG loaded with an image element does not inherit the surrounding text color. Mark decorative inline icons with `aria-hidden="true"`. Give icon only buttons an accessible name.

## Phase 2 core UI

| React | Blade | Options |
|---|---|---|
| Button | x-button | primary, secondary, outline, ghost, danger, sm/md/lg, loading |
| IconButton | x-icon-button | label, variant, size |
| ButtonGroup | x-button-group | Group label through aria-label |
| Card | x-card | flat or raised elevation, header and footer |
| Badge | x-badge | info, success, warning, error |
| Alert | x-alert | info, success, warning, error |
| Avatar | x-avatar | name, src, sm/md/lg |
| Divider | x-divider | horizontal or vertical |

### React

```tsx
import { Button, Card, Badge, Alert, Avatar } from './design-system/react';

<Card header="Project overview" footer={<Button>View project</Button>}>
  <Badge tone="success">Active</Badge>
  <Avatar name="Alex Morgan" />
  <Alert tone="info">Your workspace is ready.</Alert>
</Card>
```

### Blade

```blade
<x-card>
    <x-slot:header>Project overview</x-slot:header>
    <x-badge tone="success">Active</x-badge>
    <x-avatar name="Alex Morgan" />
    <x-slot:footer>
        <x-button wire:click="viewProject" :loading="$saving">View project</x-button>
    </x-slot:footer>
</x-card>
```

For icon buttons, supply a meaningful label and inline SVG in the slot or icon prop. Give vertical dividers a parent with a defined height and flex layout. The preview contains illustrative examples. Copy the shared stylesheet and components into a Laravel application to use them.

## Phase 3A form essentials

The Forms studio page demonstrates the refreshed controls, focus states and validation. The components use native inputs for keyboard and form behavior. Password visibility in Blade requires Alpine.js.

| React | Blade |
|---|---|
| FormField | x-form-field |
| FieldLabel | x-field-label |
| TextInput | x-text-input |
| Textarea | x-textarea |
| PasswordInput | x-password-input |
| Select | x-select |
| RadioGroup | x-radio-group |
| Switch | x-switch |

```tsx
<TextInput id="name" label="Project name" hint="Use a recognizable name." error={errors.name} value={data.name} onChange={e => setData('name', e.target.value)} />
<Select id="team" label="Team" value={data.team} onChange={e => setData('team', e.target.value)}>
  <option value="">Choose a team</option>
  <option value="design">Design</option>
</Select>
<Switch id="notify" label="Email notifications" checked={data.notify} onChange={e => setData('notify', e.target.checked)} />
```

```blade
<x-text-input id="name" label="Project name" wire:model="name" :error="$errors->first('name')" />
<x-select id="team" label="Team" wire:model="team">
    <option value="">Choose a team</option>
    <option value="design">Design</option>
</x-select>
<x-radio-group name="visibility" label="Visibility" wire:model="visibility"
    :options="[['value' => 'private', 'label' => 'Private'], ['value' => 'team', 'label' => 'Team']]" />
<x-switch id="notify" label="Email notifications" wire:model="notify" />
```

When using FormField with a custom input, connect the input to the hint and error IDs using `aria-describedby` and set `aria-invalid` when needed. React exports `fieldDescription` from the FormField module for this purpose.

## Phase 3B.1 selection

SearchableSelect accepts one string value. MultiSelect accepts an array of strings. Options use unique string values and labels, with an optional disabled flag. Both controls support local filtering, arrow navigation, Enter, Escape, validation messages and disabled state.

```tsx
import { SearchableSelect, MultiSelect } from './design-system/react';

const teams = [{ value: 'design', label: 'Design' }, { value: 'engineering', label: 'Engineering' }];
<SearchableSelect id="team" label="Team" options={teams} value={data.team} onChange={v => setData('team', v)} />
<MultiSelect id="teams" label="Teams" options={teams} value={data.teams} onChange={v => setData('teams', v)} />
```

For Blade, copy the selection components and `alpine/selection.js` into your application. Register the Alpine data provider before Alpine starts. In a Livewire application, use the Alpine instance provided by Livewire.

```js
import dsSelection from './design-system/alpine/selection';
document.addEventListener('alpine:init', () => {
  window.Alpine.data('dsSelection', dsSelection);
});
```

```blade
<x-searchable-select id="team" label="Team" wire:model="team" :options="$teams" />
<x-multi-select id="teams" label="Teams" wire:model="teams" :options="$teams" :error="$errors->first('teams')" />
```

For regular HTML forms, pass `name` and an initial `value` to the Blade components. The React controls also accept `name` for hidden form inputs. Multi-select submits entries under `name[]`. Use server validation to check submitted values against allowed options.

Open `selection.html` for the standalone interactive studio examples.

## Phase 3B.2 date and time

DatePicker, DateRangePicker and TimePicker use native browser date and time controls with shared styling. The picker interface and displayed format depend on the browser and locale. Values use ISO dates (`YYYY-MM-DD`) and 24-hour times (`HH:mm`).

```tsx
import { DatePicker, DateRangePicker, TimePicker } from './design-system/react';

<DatePicker id="due" label="Due date" value={data.due} onChange={e => setData('due', e.target.value)} />
<DateRangePicker id="period" label="Booking period" value={data.period} onChange={v => setData('period', v)} />
<TimePicker id="meeting" label="Meeting time" value={data.meeting} onChange={e => setData('meeting', e.target.value)} />
```

```blade
<x-date-picker id="due" label="Due date" wire:model="due" />
<x-date-range-picker id="period" label="Booking period" wire:model="period" :error="$errors->first('period')" />
<x-time-picker id="meeting" label="Meeting time" wire:model="meeting" />
```

Initialize the range as `['start' => '', 'end' => '']` in Livewire or the equivalent object in React. The range component uses Alpine for binding and adjusts the date bounds as values change. Validate both dates and their order on the server. For ordinary Blade forms, pass `name`, `start` and `end` to the range component.

Open `datetime.html` for the studio examples.

## Phase 3B.3 uploads

FileUpload and DropzoneUpload support single or multiple file selection, an accept filter, file names and removal. The dropzone also supports browsing with a keyboard. Blade uses Alpine for the file list and drop handling.

```tsx
import { DropzoneUpload } from './design-system/react';

<DropzoneUpload id="attachments" label="Attachments" files={files} onChange={setFiles} accept=".pdf,image/*" multiple />
```

```blade
<x-file-upload id="document" label="Document" wire:model="document" accept=".pdf" :error="$errors->first('document')" />
<x-dropzone-upload id="attachments" label="Attachments" wire:model="attachments" multiple />
```

For React, submit selected files using FormData or Inertia's file submission support. For Livewire, use its file upload binding and configure its temporary upload storage. Validate file types, sizes and counts on the server. The accept attribute only guides the file picker.

Open `uploads.html` to explore the local studio controls.

## Phase 3B.4 specialized inputs

| React | Blade |
|---|---|
| OtpInput | x-otp-input |
| RangeSlider | x-range-slider |
| ColorPicker | x-color-picker |

```tsx
<OtpInput id="code" label="Verification code" value={code} onChange={setCode} length={6} />
<RangeSlider id="volume" label="Volume" min={0} max={100} value={volume} onChange={e => setVolume(Number(e.target.value))} />
<ColorPicker id="brand" label="Brand color" value={color} onChange={e => setColor(e.target.value)} />
```

```blade
<x-otp-input id="code" label="Verification code" wire:model="code" :error="$errors->first('code')" />
<x-range-slider id="volume" label="Volume" min="0" max="100" wire:model="volume" />
<x-color-picker id="brand" label="Brand color" wire:model="brand" />
```

OTP accepts digits and supports paste and browser code autofill. Validate the code on the server and handle expiry in the application. The slider and color picker use native browser controls.

Open `specialized.html` for the studio examples.

## Phase 3C form patterns

| React | Blade |
|---|---|
| FormSection | x-form-section |
| ValidationMessage | x-validation-message |
| FormActions | x-form-actions |
| FormSummary | x-form-summary |

The summary accepts issues with a field ID and message. Match each field ID to an input so its link can move the reader to that field. An empty issue list hides the summary.

```tsx
<FormSummary issues={errors.name ? [{ field: 'name', message: errors.name }] : []} />
<FormSection title="Project details" description="Enter the project information.">
  <TextInput id="name" label="Project name" error={errors.name} value={data.name} onChange={e => setData('name', e.target.value)} />
  <FormActions><Button type="submit">Save project</Button></FormActions>
</FormSection>
```

```blade
<x-form-summary :issues="$issues" />
<x-form-section title="Project details" description="Enter the project information.">
    <x-text-input id="name" label="Project name" wire:model="name" :error="$errors->first('name')" />
    <x-form-actions>
        <x-button type="submit">Save project</x-button>
    </x-form-actions>
</x-form-section>
```

Supply Blade issues as an array of `['field' => 'name', 'message' => 'Enter a name.']` entries. Validation and submission remain the application's responsibility.

Open `form-patterns.html` for the interactive local example.

## Phase 4 navigation

| React | Blade |
|---|---|
| Navbar | x-navbar |
| Sidebar | x-sidebar |
| NavLink | x-nav-link |
| Breadcrumbs | x-breadcrumbs |
| Tabs | x-tabs |
| Pagination | x-pagination |
| Stepper | x-stepper |
| DropdownMenu | x-dropdown-menu |
| MobileNav | x-mobile-nav |
| ContextMenu | x-context-menu |
| CommandPalette | x-command-palette |

```tsx
<Navbar><NavLink href="/projects" current>Projects</NavLink></Navbar>
<Sidebar collapsible><NavLink href="/settings">Settings</NavLink></Sidebar>
<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
<Pagination page={page} lastPage={lastPage} href={n => `/projects?page=${n}`} />
```

```blade
<x-navbar><x-nav-link href="/projects" :current="request()->is('projects')">Projects</x-nav-link></x-navbar>
<x-sidebar collapsible><x-nav-link href="/settings">Settings</x-nav-link></x-sidebar>
<x-breadcrumbs :items="$breadcrumbs" />
<x-pagination :paginator="$projects" />
```

Tabs use a controlled value in React and a selected index in Blade. Blade tabs, sidebar collapse and command palette require Alpine. Blade pagination expects a length-aware Laravel paginator. React links use standard anchors. Adapt them to your Inertia navigation conventions when needed.

CommandPalette opens through its `open` prop in React. In Blade, dispatch `open-command-palette` on the window and provide commands with label and href entries. Applications can attach their preferred keyboard shortcut.

Open `navigation.html` for the interactive studio examples.

## Phase 5 overlays

| React | Blade |
|---|---|
| Dialog | x-dialog |
| Modal | x-modal |
| Drawer | x-drawer |
| Sheet | x-sheet |
| Popover | x-popover |
| Tooltip | x-tooltip |
| HoverCard | x-hover-card |
| AlertDialog | x-alert-dialog |

Dialogs use the browser's native modal dialog layer. React dialogs take an `open` prop and an `onClose` callback. AlertDialog also accepts `onConfirm` and `onCancel`.

```tsx
<Modal open={open} onClose={() => setOpen(false)} title="Project details">
  <p>Project information goes here.</p>
</Modal>
<Popover trigger="Details"><p>Additional information.</p></Popover>
<Tooltip text="Save changes"><button type="button">Save</button></Tooltip>
```

Blade dialogs use Alpine window events. Open a dialog with its ID and close it with the close button or a matching event from inside the dialog.

```blade
<x-button x-on:click="$dispatch('open-dialog', { id: 'project-details' })">View details</x-button>
<x-modal id="project-details" title="Project details">
    <p>Project information goes here.</p>
</x-modal>
```

The Blade alert dialog dispatches `dialog-confirmed` with the dialog ID in the event detail. Connect the event to an application action as needed. Confirm destructive operations on the server.

Open `overlays.html` for the interactive studio examples.

## Phase 6 data display

| React | Blade |
|---|---|
| Table, DataTable, SortableTable | x-table, x-data-table, x-sortable-table |
| SearchBar, FilterToolbar | x-search-bar, x-filter-toolbar |
| DataList, DescriptionList | x-data-list, x-description-list |
| Accordion | x-accordion |
| Timeline, ActivityFeed | x-timeline, x-activity-feed |
| MetricCard, StatCard | x-metric-card, x-stat-card |
| CodeBlock, ImageGallery | x-code-block, x-image-gallery |

```tsx
import { DataTable, MetricCard } from './design-system/react';

<MetricCard label="Active projects" value={12} trend="Across 4 teams" />
<DataTable caption="Projects" rows={projects} columns={[
  { key: 'name', label: 'Project' },
  { key: 'status', label: 'Status' },
]} />
```

```blade
<x-metric-card label="Active projects" :value="12" trend="Across 4 teams" />
<x-data-table caption="Projects" :rows="$projects" :columns="[
    ['key' => 'name', 'label' => 'Project'],
    ['key' => 'status', 'label' => 'Status'],
]" />
```

DataTable filters and sorts the supplied records in the browser. React rows require unique IDs. Blade accepts arrays of scalar cell values. Use the table component for custom markup and server-side pagination for large datasets.

Open `data-display.html` for the interactive studio examples.

### Tables and guided file import

The Data Display section also includes paginated tables and a CSV import wizard. Open `tables.html` and `import.html` in Studio. The import preview can load sample data or read a local CSV.

DataTable supports `pageSize`, `selectable`, `onSelectionChange` and an optional `filter` predicate. Selection is retained across pages and filters. Rows require unique IDs. Blade uses `page-size` and `selectable` and emits a `selection-change` event with `detail.ids`.

```tsx
<DataTable caption="Projects" rows={projects} columns={columns} pageSize={10}
  selectable onSelectionChange={setSelectedIds} />

<ImportWizard fields={[
  { key: 'name', label: 'Project name', required: true },
  { key: 'team', label: 'Team', required: true },
]} onImport={async rows => { await submitImport(rows); }} />
```

The wizard reads comma separated UTF-8 CSV files up to 5 MB and 1,000 data rows by default. It checks quoting, column counts and required mappings. It previews up to 10 rows before calling `onImport`. Throw an error to keep the user on the review step.

For Blade, register the Alpine provider before Alpine starts, alongside the selection provider.

```js
import dsImportWizard from './design-system/alpine/import-wizard';
document.addEventListener('alpine:init', () => {
  window.Alpine.data('dsImportWizard', dsImportWizard);
});
```

```blade
<x-data-table :rows="$projects" :columns="$columns" :page-size="10" selectable />
<x-import-wizard :fields="$importFields" method="importProjects" />
```

The Livewire method receives the mapped rows and must return `['ok' => true]` after a successful import or `['ok' => false, 'message' => '...']` on failure. Without a method, the component emits `import-ready` with `detail.rows` and reports that records are prepared locally. Authorize the server action, validate every row and enforce size and count limits on the server before persisting.

### Row actions and import templates

Provide a React render function for row actions. Column renderers can display semantic status badges.

```tsx
<DataTable caption="Projects" rows={projects} columns={columns}
  actions={row => <>
    <button className="ds-row-action" onClick={() => editProject(row.id)}>Edit</button>
    <button className="ds-row-action ds-row-action-danger" onClick={() => archiveProject(row.id)}>Archive</button>
  </>} />
```

Blade accepts action definitions and emits `table-action` with `detail.action` and `detail.id`.

```blade
<x-data-table :rows="$projects" :columns="$columns" :actions="[
    ['key' => 'edit', 'label' => 'Edit'],
    ['key' => 'archive', 'label' => 'Archive', 'tone' => 'danger'],
]" />
```

Handle the event in the application and authorize each server-side action. Supply `templateUrl` to React or `template-url` to Blade to show a download link for your CSV template.

## Phase 7 feedback and loading

Open `feedback.html` for interactive notification, progress, skeleton and empty-state examples.

```tsx
<ToastProvider><App /></ToastProvider>
// Inside a descendant component
const notify = useToast();
// In an event handler
notify('Changes saved.', 'success');
```

```tsx
<ProgressBar value={65} label="Upload progress" />
<Skeleton lines={3} />
<EmptyState title="No projects yet" description="Create your first project."
  action={<Button onClick={createProject}>Create project</Button>} />
```

Register the Alpine provider before Alpine starts and mount the toast region once in the application layout.

```js
import dsToasts from './design-system/alpine/toasts';
document.addEventListener('alpine:init', () => window.Alpine.data('dsToasts', dsToasts));
```

```blade
<x-toast-region />
<x-progress-bar :value="65" label="Upload progress" />
<x-skeleton :lines="3" />
<x-empty-state title="No projects yet" description="Create your first project." />
```

Dispatch a browser event named `notify` with a message and an optional tone of info, success, warning or error.

## Phase 8 charts and analytics

Open `charts.html` for the interactive chart gallery. Filter by category, inspect a chart, switch datasets and expand its data table.

```tsx
<Chart title="Monthly activity" type="line" data={[
  { label: 'January', value: 42 },
  { label: 'February', value: 58 },
]} />
```

```blade
<x-chart title="Monthly activity" type="line" :data="[
    ['label' => 'January', 'value' => 42],
    ['label' => 'February', 'value' => 58],
]" />
```

Supported types are `bar`, `horizontal`, `stacked`, `line`, `area`, `pie`, `donut`, `histogram`, `boxplot`, `scatter`, `bubble`, `heatmap`, `radar`, `gauge`, `funnel` and `waterfall`.

| Type | Additional fields and expectations |
|---|---|
| Stacked | `series` identifies each stack segment. Repeat the label for each series. |
| Scatter | `x` and `y` are numeric coordinates. |
| Bubble | `x` and `y` are coordinates. `value` controls bubble size. |
| Heatmap | `x` and `y` identify grid coordinates. `value` controls intensity. |
| Histogram | Supply ordered, equal-width bins as labels and their frequencies as values. |
| Box plot | Supply `low`, `q1`, `median`, `q3` and `high`. |
| Gauge | The first value is a percentage from 0 to 100. |
| Waterfall | Signed values represent successive changes. |

Other charts use `label` and `value`. Most charts use a nonnegative scale. Prepare and validate aggregated data in your application. Charts use SVG without an external charting library.

For Blade, register the Alpine provider before Alpine starts. The graphic renders when Alpine initializes. The data table remains available in the HTML.

```js
import dsChart from './design-system/alpine/chart';
document.addEventListener('alpine:init', () => window.Alpine.data('dsChart', dsChart));
```

The Studio uses a generated classic script for local HTML previews. After editing the shared chart engine, run `node design-system/shared/build-chart-studio.cjs` and `node --test design-system/shared/chart-engine.test.mjs`.

## Phase 9 dashboards

Open `dashboards.html` to explore executive, operations, finance, project and product analytics dashboards. The preview includes reporting periods, chart selection, responsive layouts, record search, record details and CSV export using sample data.

The dashboard preview uses a responsive workspace sidebar, a compact toolbar, KPI cards, a trend chart and a distribution panel. The separate `dashboard-app.css` stylesheet supplies its standalone visual design. The application components below use the shared Tailwind tokens.

Wrap a dashboard in the workspace shell to add navigation and a toolbar.

```tsx
import { DashboardShell } from './design-system/react';

<DashboardShell brand="Northstar" workspace="Northstar team"
  items={[{ label: 'Overview', href: '/dashboard', active: true }]}
  account={<span>Alex Morgan</span>}>
  <Dashboard title="Executive overview">{/* dashboard widgets */}</Dashboard>
</DashboardShell>
```

```blade
<x-dashboard-shell brand="Northstar" workspace="Northstar team"
    :items="[['label' => 'Overview', 'href' => '/dashboard', 'active' => true]]">
    <x-dashboard title="Executive overview">
        <x-dashboard-metric label="Active projects" :value="32" />
    </x-dashboard>
</x-dashboard-shell>
```

The dashboard grid supports quarter, half and full-width widgets. On smaller screens it reduces to two columns and then one.

```tsx
import { Dashboard, DashboardMetric, DashboardWidget, Chart } from './design-system/react';

<Dashboard title="Executive overview" description="Workspace performance">
  <DashboardMetric label="Revenue" value="$248,500" change="12.4%" direction="up" tone="positive"
    sparkline={[32, 38, 35, 46, 52, 64]} detail="vs previous period" />
  <DashboardMetric label="Projects" value={32} />
  <DashboardWidget title="Revenue trend" span="half">
    <Chart title="Monthly revenue" type="line" data={[{label: 'Jan', value: 42}, {label: 'Feb', value: 58}]} />
  </DashboardWidget>
</Dashboard>
```

```blade
<x-dashboard title="Executive overview" description="Workspace performance">
    <x-dashboard-metric label="Revenue" value="$248,500" change="12.4%" direction="up" tone="positive"
        :sparkline="[32, 38, 35, 46, 52, 64]" detail="vs previous period" />
    <x-dashboard-widget title="Revenue trend" span="half">
        <x-chart title="Monthly revenue" type="line" :data="$revenueData" />
    </x-dashboard-widget>
</x-dashboard>
```

The host application supplies reporting data, permissions and export endpoints. Metric direction controls the arrow. Set `tone` to `positive`, `negative` or `neutral` to communicate whether a change is favorable. Optional icons and sparklines add context. The Studio comparison series uses sample data.

## Phase 10A–10C foundation

### Shared tokens

`foundation.css` is the source for colors, typography, spacing, elevation, motion and dashboard gutters. `tokens.css` imports it and exposes Tailwind 4 utilities. The standalone dashboard preview imports the same foundation. Keep both files together when copying the library. Override the `--ds-*` properties at a theme boundary to customize an application. Use `data-theme="dark"` or `data-theme="light"` on the document or a preview container.

Dashboard gutters and gaps use shared fluid values. The widget grid responds to the available dashboard width after the sidebar. Widget spans include `quarter`, `third`, `half`, `two-thirds` and `full`.

### Workspace controls

```tsx
import { DashboardShell, AccountMenu, SearchPalette, Dashboard, DashboardWidget, InsightList } from './design-system/react';

<DashboardShell brand="Northstar" workspace="Northstar team" items={navigation}
  account={<AccountMenu name="Alex Morgan" role="Workspace admin" initials="AM"
    items={[{key: 'profile', label: 'Profile', href: '/profile'},
      {key: 'settings', label: 'Settings', href: '/settings'},
      {key: 'logout', label: 'Log out', danger: true}]}
    onAction={handleAccountAction} />}
  toolbar={<SearchPalette items={searchItems} onSelect={handleSearchSelection} />}>
  <Dashboard title="Overview">
    <DashboardWidget title="Needs attention" span="third"><InsightList items={insights} /></DashboardWidget>
  </Dashboard>
</DashboardShell>
```

```blade
<x-dashboard-shell brand="Northstar" workspace="Northstar team" :items="$navigation">
    <x-slot:account>
        <x-account-menu name="Alex Morgan" role="Workspace admin" initials="AM" :items="$accountItems" />
    </x-slot:account>
    <x-slot:toolbar>
        <x-search-palette id="workspace-search" :items="$searchItems" />
    </x-slot:toolbar>
    <x-dashboard title="Overview">
        <x-dashboard-widget title="Needs attention" span="third">
            <x-insight-list :items="$insights" />
        </x-dashboard-widget>
    </x-dashboard>
</x-dashboard-shell>
```

Navigation items use `label`, `href` and optional `active`. Account items use `key`, `label`, optional `href` and `danger`. Actions without an href call `onAction` in React or dispatch `account-action` with `detail.action` in Blade. Handle logout with your application's authenticated POST and CSRF protection.

Register the Alpine search provider before Alpine starts.

```js
import dsSearchPalette from './design-system/alpine/search-palette';
document.addEventListener('alpine:init', () => window.Alpine.data('dsSearchPalette', dsSearchPalette));
```

Search items use `id`, `label`, optional `description` and `keywords`. Handle the `search-select` event with `detail.item` in Blade. Supply only results the current user may access. Insight items use `id`, `title`, optional `description`, `href` and `tone` with values info, success, warning or danger.

Phase 10D–10F still cover application integration, accessibility acceptance testing and distribution packaging.

## Phase 11–12 responsive QA and integration

See [INTEGRATION.md](INTEGRATION.md) for source-check results, the visual
acceptance checklist and host integration examples for both stacks.

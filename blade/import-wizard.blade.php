@props(['fields' => [], 'maxRows' => 1000, 'method' => null, 'templateUrl' => null])
<section class="ds-form-section" x-data="dsImportWizard({ fields: @js($fields), maxRows: @js($maxRows), method: @js($method) })" {{ $attributes }}>
    <header class="ds-import-heading"><div><h2 class="ds-form-section-title">Import CSV</h2>
        <p class="ds-form-section-description">Upload, map and review your records.</p>
        </div>@if($templateUrl)<a href="{{ $templateUrl }}" download class="ds-nav-link">Download template</a>@endif
    </header>
    <ol class="ds-stepper ds-import-steps" aria-label="Import progress">
        @foreach(['file' => 'Upload', 'mapping' => 'Validate', 'review' => 'Preview', 'confirm' => 'Confirm', 'done' => 'Results'] as $key => $label)
            <li class="ds-step" x-bind:aria-current="step === @js($key) ? 'step' : null">
                <span class="ds-step-number">{{ $loop->iteration }}</span>{{ $label }}
            </li>
        @endforeach
    </ol>
    <div class="ds-import-layout"><div class="ds-import-main">
    <p class="ds-field-error" role="alert" x-show="error" x-text="error" x-cloak></p>
    <div x-show="step === 'file'">
        <div class="ds-upload-zone" x-on:dragover.prevent x-on:drop.prevent="read($event.dataTransfer.files[0])">
            <p class="ds-upload-title">Drop your CSV file here</p><p class="ds-field-hint">or select a file from your device</p>
            <input type="file" aria-label="Browse CSV files" accept=".csv,text/csv" class="ds-file-input" x-ref="file"
                x-bind:disabled="busy" x-on:change="read($event.target.files[0])">
            <label class="ds-file-trigger" x-on:click="$refs.file.click()">Browse files</label>
        </div>
        <p class="ds-field-hint" x-text="fileName || 'Up to 5 MB and ' + maxRows + ' data rows.'"></p>
    </div>
    <div class="ds-field" x-show="step === 'mapping'" x-cloak>
        <template x-for="field in fields" x-bind:key="field.key">
            <label class="ds-field"><span class="ds-field-label" x-text="field.label + (field.required ? ' *' : '')"></span>
                <select class="ds-select" x-model="mapping[field.key]">
                    <option value="">Skip field</option>
                    <template x-for="(header, index) in headers" x-bind:key="index">
                        <option x-bind:value="String(index)" x-text="header || 'Column ' + (index + 1)"></option>
                    </template>
                </select>
            </label>
        </template>
    </div>
    <div x-show="step === 'review'" x-cloak>
        <p class="mb-3 text-sm text-muted" x-text="'Reviewing ' + mapped.length + ' records. Showing up to 10.'"></p>
        <div class="ds-table-wrap"><table class="ds-table">
            <thead><tr><template x-for="field in fields.filter(f => mapping[f.key] !== '')" x-bind:key="field.key"><th scope="col" x-text="field.label"></th></template></tr></thead>
            <tbody><template x-for="(row, index) in mapped.slice(0, 10)" x-bind:key="index"><tr>
                <template x-for="field in fields.filter(f => mapping[f.key] !== '')" x-bind:key="field.key"><td x-text="row[field.key]"></td></template>
            </tr></template></tbody>
        </table></div>
    </div>
    <p x-show="step === 'confirm'" x-cloak x-text="'Import ' + rows.length + ' records from ' + fileName + '?'"></p>
    <p role="status" x-show="step === 'done'" x-cloak x-text="method ? 'Import completed.' : 'Records prepared for the application.'"></p>
    <div class="ds-form-actions">
        <button type="button" class="ds-button ds-secondary" x-show="['mapping','review','confirm'].includes(step)" x-on:click="back()" x-bind:disabled="busy">Back</button>
        <button type="button" class="ds-button ds-primary" x-show="['file','mapping','review'].includes(step)" x-on:click="next()" x-bind:disabled="busy || (step === 'file' && !fileName)">Continue</button>
        <button type="button" class="ds-button ds-primary" x-show="step === 'confirm'" x-on:click="confirm()" x-bind:disabled="busy">Confirm import</button>
        <button type="button" class="ds-button ds-secondary" x-show="step === 'done'" x-on:click="reset()">Import another file</button>
    </div>
    </div><aside class="ds-import-guide"><h3 class="ds-form-section-title">Before you import</h3>
        <ul><li>Use the CSV template or include a header row.</li><li>Map each required field to one column.</li><li>Review records before confirming.</li></ul>
        <p class="ds-field-hint">Maximum file size 5 MB. Up to {{ $maxRows }} data rows.</p>
    </aside></div>
</section>

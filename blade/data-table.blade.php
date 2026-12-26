@props(['rows' => [], 'columns' => [], 'caption' => 'Data table', 'searchable' => true, 'pageSize' => 10, 'selectable' => false, 'actions' => []])
<div x-data="{ rows: @js($rows), columns: @js($columns), query: '', key: '', direction: 1, page: 1, selected: [],
        size: {{ max(1, (int) $pageSize) }},
        get visible() {
            const q = this.query.toLocaleLowerCase().trim();
            const result = this.rows.filter(row => this.columns.some(col => String(row[col['key']] ?? '').toLocaleLowerCase().includes(q)));
            if (this.key) result.sort((a,b) => this.direction * String(a[this.key] ?? '').localeCompare(String(b[this.key] ?? ''), undefined, { numeric: true }));
            return result;
        },
        get last() { return Math.max(1, Math.ceil(this.visible.length / this.size)); },
        get pageRows() { const p = Math.min(this.page, this.last); return this.visible.slice((p-1)*this.size, p*this.size); },
        get current() { return Math.min(this.page, this.last); },
        sort(key) { this.direction = this.key === key ? -this.direction : 1; this.key = key; this.page = 1; },
        toggle(id) {
            this.selected = this.selected.includes(id) ? this.selected.filter(v => v !== id) : [...this.selected, id];
            this.$dispatch('selection-change', { ids: this.selected });
        },
        togglePage() {
            const ids = this.pageRows.map(row => row.id);
            this.selected = ids.every(id => this.selected.includes(id)) ? this.selected.filter(id => !ids.includes(id)) : [...new Set([...this.selected, ...ids])];
            this.$dispatch('selection-change', { ids: this.selected });
        }
    }" {{ $attributes }}>
    @if($searchable)<div class="ds-data-toolbar"><input type="search" class="ds-input max-w-sm" aria-label="Search {{ $caption }}" placeholder="Search records…" x-model="query" x-on:input="page = 1"><span class="text-sm text-muted" x-text="visible.length + ' records'"></span></div>@endif
    @if($selectable)<p class="mb-2 text-sm text-muted" x-text="selected.length + ' selected'"></p>@endif
    <div class="ds-table-wrap"><table class="ds-table">
        <caption class="sr-only">{{ $caption }}</caption>
        <thead><tr>
            @if($selectable)<th scope="col"><input type="checkbox" aria-label="Select current page" x-bind:checked="pageRows.length > 0 && pageRows.every(row => selected.includes(row.id))" x-on:change="togglePage()"></th>@endif
            @foreach($columns as $column)
            <th scope="col" x-bind:aria-sort="key === @js($column['key']) ? (direction === 1 ? 'ascending' : 'descending') : null">
                @if($column['sortable'] ?? true)<button type="button" x-on:click="sort(@js($column['key']))">{{ $column['label'] }} <span aria-hidden="true">↕</span></button>
                @else{{ $column['label'] }}@endif
            </th>
            @endforeach
            @if(count($actions))<th scope="col">Actions</th>@endif
        </tr></thead>
        <tbody><template x-for="row in pageRows" x-bind:key="row.id"><tr>
            @if($selectable)<td><input type="checkbox" x-bind:aria-label="'Select record ' + row.id" x-bind:checked="selected.includes(row.id)" x-on:change="toggle(row.id)"></td>@endif
            <template x-for="column in columns" x-bind:key="column.key"><td x-text="row[column.key] ?? ''"></td></template>
            @if(count($actions))<td><div class="ds-row-actions">
                @foreach($actions as $action)
                    <button type="button" class="ds-row-action {{ ($action['tone'] ?? '') === 'danger' ? 'ds-row-action-danger' : '' }}"
                        x-on:click="$dispatch('table-action', { action: @js($action['key']), id: row.id })">{{ $action['label'] }}</button>
                @endforeach
            </div></td>@endif
        </tr></template><tr x-show="!pageRows.length"><td colspan="{{ count($columns) + ($selectable ? 1 : 0) + (count($actions) ? 1 : 0) }}" class="text-muted">No records found.</td></tr></tbody>
    </table></div>
    <nav aria-label="Table pagination" class="ds-data-toolbar mt-4" x-show="last > 1" x-cloak>
        <button type="button" class="ds-nav-link" x-bind:disabled="current === 1" x-on:click="page = current - 1">Previous</button>
        <span class="text-sm text-muted" x-text="'Page ' + current + ' of ' + last"></span>
        <button type="button" class="ds-nav-link" x-bind:disabled="current === last" x-on:click="page = current + 1">Next</button>
    </nav>
</div>

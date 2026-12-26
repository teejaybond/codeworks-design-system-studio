<x-dashboard title="Workspace overview" description="Sample reporting data">
    <x-slot:actions>
        <label class="grid gap-1 text-sm text-muted">
            Reporting period
            <select class="ds-input" wire:model.live="period">
                <option value="week">Last 7 days</option>
                <option value="month">Last 30 days</option>
                <option value="quarter">Last 90 days</option>
            </select>
        </label>
    </x-slot:actions>
    @foreach($metrics as $metric)
        <x-dashboard-metric :label="$metric['label']" :value="$metric['value']" />
    @endforeach
</x-dashboard>

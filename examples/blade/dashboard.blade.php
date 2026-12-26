{{-- Render with the same authorized workspace data as the Inertia example. --}}
@php
    $searchDestinations = collect($searchItems)->pluck('href', 'id')->all();
@endphp
<x-dashboard-shell brand="Northstar" :workspace="$workspace" :items="$navigation">
    <x-slot:account>
        <div x-data x-on:account-action="if ($event.detail.action === 'logout') $refs.logout.submit()">
            <x-account-menu :name="$account['name']" :role="$account['role']"
                :initials="$account['initials']" :items="$account['items']" />
            <form x-ref="logout" method="POST" action="{{ $logoutUrl }}">@csrf</form>
        </div>
    </x-slot:account>
    <x-slot:toolbar>
        <div x-data="{ destinations: @js($searchDestinations) }"
            x-on:search-select="if (destinations[$event.detail.item.id]) window.location.assign(destinations[$event.detail.item.id])">
            <x-search-palette id="workspace-search" :items="$searchItems" />
        </div>
    </x-slot:toolbar>
    <x-dashboard title="Workspace overview" description="A summary of your workspace.">
        @foreach($metrics as $metric)
            <x-dashboard-metric :label="$metric['label']" :value="$metric['value']"
                :change="$metric['change'] ?? null" :sparkline="$metric['sparkline'] ?? []" />
        @endforeach
        <x-dashboard-widget title="Needs attention" span="full">
            <x-insight-list :items="$insights" />
        </x-dashboard-widget>
    </x-dashboard>
</x-dashboard-shell>

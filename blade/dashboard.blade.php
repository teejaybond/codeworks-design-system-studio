@props(['title', 'description' => null])
<main {{ $attributes->class(['ds-dashboard']) }}>
    <header class="ds-dashboard-header"><div><h1>{{ $title }}</h1>@if($description)<p>{{ $description }}</p>@endif</div>
        @isset($actions)<div class="ds-dashboard-actions">{{ $actions }}</div>@endisset
    </header>
    <div class="ds-dashboard-grid">{{ $slot }}</div>
</main>

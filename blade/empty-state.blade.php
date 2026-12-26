@props(['title', 'description'])
<section {{ $attributes->class(['ds-empty-state']) }}>
    <div class="ds-empty-icon" aria-hidden="true">{{ $icon ?? '✧' }}</div>
    <h3>{{ $title }}</h3><p>{{ $description }}</p>{{ $slot }}
</section>

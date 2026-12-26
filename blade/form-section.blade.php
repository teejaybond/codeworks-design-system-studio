@props(['title', 'description' => null])
<section {{ $attributes->class(['ds-form-section']) }}>
    <header><h2 class="ds-form-section-title">{{ $title }}</h2>
        @if($description)<p class="ds-form-section-description">{{ $description }}</p>@endif
    </header>
    {{ $slot }}
</section>

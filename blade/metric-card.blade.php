@props(['label', 'value', 'trend' => null])
<section {{ $attributes->class(['ds-metric']) }}><p class="ds-metric-label">{{ $label }}</p>
    <p class="ds-metric-value">{{ $value }}</p>@if($trend)<p class="ds-metric-trend">{{ $trend }}</p>@endif
</section>

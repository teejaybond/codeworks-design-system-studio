@props(['label', 'value', 'change' => null, 'direction' => 'neutral', 'detail' => null, 'sparkline' => [], 'tone' => null])
@php
    $direction = in_array($direction, ['up','down','neutral'], true) ? $direction : 'neutral';
    $tone = in_array($tone, ['positive','negative','neutral'], true) ? $tone : ($direction === 'up' ? 'positive' : ($direction === 'down' ? 'negative' : 'neutral'));
    $values = array_values(array_filter($sparkline, fn ($v) => is_numeric($v) && is_finite((float) $v)));
    $points = [];
    if (count($values) > 1) {
        $low = min($values);
        $range = max(1, max($values) - $low);
        foreach ($values as $i => $v) {
            $points[] = (3 + 74 * $i / (count($values)-1)).','. (25 - 22 * ($v-$low) / $range);
        }
    }
@endphp
<section {{ $attributes->class(['ds-dashboard-metric ds-widget-quarter']) }}>
    @if(isset($icon) || count($points))
        <div class="ds-metric-visual">
            @isset($icon)<span class="ds-metric-icon" aria-hidden="true">{{ $icon }}</span>@endisset
            @if(count($points))<svg viewBox="0 0 80 28" aria-hidden="true"><polyline points="{{ implode(' ', $points) }}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>@endif
        </div>
    @endif
    <p>{{ $label }}</p><strong>{{ $value }}</strong>
    @if($change || $detail)<div>
        @if($change)<span class="ds-metric-change ds-tone-{{ $tone }}">{{ $direction === 'up' ? '↑ ' : ($direction === 'down' ? '↓ ' : '') }}{{ $change }}</span>@endif
        @if($detail)<small>{{ $detail }}</small>@endif
    </div>@endif
</section>

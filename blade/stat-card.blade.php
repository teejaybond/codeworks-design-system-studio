@props(['label', 'value', 'trend' => null])
<x-metric-card :label="$label" :value="$value" :trend="$trend" {{ $attributes }} />

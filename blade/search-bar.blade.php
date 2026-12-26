@props(['label' => 'Search'])
<input type="search" aria-label="{{ $label }}" placeholder="{{ $label }}…" {{ $attributes->class(['ds-input', 'max-w-sm']) }}>

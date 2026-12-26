@props(['label', 'variant' => 'primary', 'size' => 'md', 'type' => 'button', 'disabled' => false])
<x-button :variant="$variant" :size="$size" :type="$type" :disabled="$disabled" :aria-label="$label" {{ $attributes->class(['ds-icon-button']) }}>
    <span aria-hidden="true">{{ $slot }}</span>
</x-button>

@props(['id', 'label'])
<label for="{{ $id }}" class="inline-flex items-center gap-2 text-ink">
    <input id="{{ $id }}" type="checkbox" {{ $attributes->class(['ds-checkbox']) }}>
    {{ $label }}
</label>

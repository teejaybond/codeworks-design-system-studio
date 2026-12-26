@props(['id', 'label'])
<label for="{{ $id }}" class="ds-choice">
    <input id="{{ $id }}" type="checkbox" role="switch" {{ $attributes->class(['ds-switch']) }}>
    {{ $label }}
</label>

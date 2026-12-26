@props(['id', 'label', 'hint' => null, 'error' => null])
@php($description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : '')))
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <div class="ds-color-control" x-data="{ color: '' }">
        <input id="{{ $id }}" type="color" {{ $attributes->class(['ds-color-input']) }} x-init="color = $el.value"
            x-on:input="color = $el.value" @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>
        <span class="font-mono" aria-hidden="true" x-text="color.toUpperCase()"></span>
    </div>
</x-form-field>

@props(['id', 'label', 'hint' => null, 'error' => null])
@php($description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : '')))
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <input id="{{ $id }}" type="date" {{ $attributes->class(['ds-input', 'ds-date-input']) }}
        @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>
</x-form-field>

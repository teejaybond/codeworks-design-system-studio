@props(['id', 'label', 'hint' => null, 'error' => null])
@php($description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : '')))
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <textarea id="{{ $id }}" {{ $attributes->class(['ds-input', 'ds-textarea']) }} @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>{{ $slot }}</textarea>
</x-form-field>

@props(['id', 'label', 'hint' => null, 'error' => null])
@php($description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : '')))
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <div class="ds-select-wrap">
        <select id="{{ $id }}" {{ $attributes->class(['ds-select']) }} @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>{{ $slot }}</select>
        <svg class="ds-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </div>
</x-form-field>

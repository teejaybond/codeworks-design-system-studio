@props(['id', 'label', 'hint' => null, 'error' => null])
@php($description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : '')))
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <div class="ds-password-wrap" x-data="{ visible: false }">
        <input id="{{ $id }}" type="password" x-bind:type="visible ? 'text' : 'password'" autocomplete="current-password" {{ $attributes->class(['ds-input']) }} @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>
        <button type="button" class="ds-reveal" x-on:click="visible = !visible" x-bind:aria-pressed="visible" x-bind:aria-label="visible ? 'Hide password' : 'Show password'" @disabled($attributes->get('disabled'))><span x-text="visible ? 'Hide' : 'Show'">Show</span></button>
    </div>
</x-form-field>

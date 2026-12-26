@props(['id', 'label', 'length' => 6, 'value' => '', 'hint' => null, 'error' => null, 'disabled' => false])
@php
    $model = $attributes->wire('model');
    $description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : ''));
    $length = max(1, min(12, (int) $length));
@endphp
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <div class="ds-otp" x-data="{ code: @if($model->value()) @entangle($model) @else @js($value) @endif, position: 0 }">
        <input id="{{ $id }}" type="text" inputmode="numeric" autocomplete="one-time-code"
            class="absolute inset-0 size-full cursor-text opacity-0" x-bind:value="code"
            {{ $attributes->whereDoesntStartWith('wire:model') }} @disabled($disabled)
            x-on:input="code = $event.target.value.replace(/\D/g, '').slice(0, {{ $length }}); $event.target.value = code; position = $event.target.selectionStart"
            x-on:select="position = $el.selectionStart"
            @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>
        @for($i = 0; $i < $length; $i++)
            <span class="ds-otp-cell" aria-hidden="true" x-bind:data-active="Math.min(position, {{ $length - 1 }}) === {{ $i }}" x-text="code[{{ $i }}] || '·'">·</span>
        @endfor
    </div>
</x-form-field>

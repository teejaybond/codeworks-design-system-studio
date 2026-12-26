@props(['id', 'label', 'start' => '', 'end' => '', 'min' => null, 'max' => null, 'disabled' => false, 'hint' => null, 'error' => null, 'name' => null])
@php
    $model = $attributes->wire('model');
    $description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : ''));
@endphp
<fieldset class="ds-field" @disabled($disabled) @if($description) aria-describedby="{{ $description }}" @endif
    x-data="{ range: @if($model->value()) @entangle($model) @else @js(['start' => $start, 'end' => $end]) @endif }">
    <legend class="ds-field-label">{{ $label }}</legend>
    <div class="ds-date-range">
        <div class="ds-date-part">
            <label class="ds-date-part-label" for="{{ $id }}-start">Start date</label>
            <input id="{{ $id }}-start" type="date" class="ds-input ds-date-input" x-model="range.start"
                @if($name) name="{{ $name }}[start]" @endif
                @if($min) min="{{ $min }}" @endif x-bind:max="range.end && (!@js($max) || range.end < @js($max)) ? range.end : @js($max)"
                @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>
        </div>
        <div class="ds-date-part">
            <label class="ds-date-part-label" for="{{ $id }}-end">End date</label>
            <input id="{{ $id }}-end" type="date" class="ds-input ds-date-input" x-model="range.end"
                @if($name) name="{{ $name }}[end]" @endif
                x-bind:min="range.start && (!@js($min) || range.start > @js($min)) ? range.start : @js($min)" @if($max) max="{{ $max }}" @endif
                @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>
        </div>
    </div>
    @if($hint)<p class="ds-field-hint" id="{{ $id }}-hint">{{ $hint }}</p>@endif
    @if($error)<p class="ds-field-error" id="{{ $id }}-error">{{ $error }}</p>@endif
</fieldset>

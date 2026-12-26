@props(['id', 'label', 'hint' => null, 'error' => null])
<div class="ds-field">
    <label for="{{ $id }}" class="ds-field-label">{{ $label }}</label>
    {{ $slot }}
    @if($hint)<p class="ds-field-hint" id="{{ $id }}-hint">{{ $hint }}</p>@endif
    @if($error)<p class="ds-field-error" id="{{ $id }}-error">{{ $error }}</p>@endif
</div>

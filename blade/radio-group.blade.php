@props(['name', 'label', 'options' => [], 'value' => null, 'disabled' => false])
<fieldset class="ds-field" @disabled($disabled)>
    <legend class="ds-field-label mb-2">{{ $label }}</legend>
    @foreach($options as $option)
        <label class="ds-choice">
            <input type="radio" name="{{ $name }}" value="{{ $option['value'] }}" {{ $attributes->class(['ds-radio']) }} @checked($value !== null && (string) $value === (string) $option['value']) @disabled($option['disabled'] ?? false)>
            {{ $option['label'] }}
        </label>
    @endforeach
</fieldset>

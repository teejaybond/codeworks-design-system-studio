@props(['for'])
<label for="{{ $for }}" {{ $attributes->class(['ds-field-label']) }}>{{ $slot }}</label>

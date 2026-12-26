@props(['orientation' => 'horizontal'])
@php($orientation = $orientation === 'vertical' ? 'vertical' : 'horizontal')
<div role="separator" aria-orientation="{{ $orientation }}" {{ $attributes->class(['ds-divider', 'ds-divider-'.$orientation]) }}></div>

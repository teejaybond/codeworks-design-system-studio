@props(['variant' => 'primary', 'size' => 'md', 'type' => 'button', 'loading' => false, 'disabled' => false])
@php
    $variant = in_array($variant, ['primary','secondary','outline','ghost','danger'], true) ? $variant : 'primary';
    $size = in_array($size, ['sm','md','lg'], true) ? $size : 'md';
@endphp
<button type="{{ $type }}" @disabled($disabled || $loading) @if($loading) aria-busy="true" @endif {{ $attributes->class(['ds-button', 'ds-'.$variant, 'ds-'.$size]) }}>
    @if($loading)<span class="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none" aria-hidden="true"></span>@endif
    {{ $slot }}
</button>

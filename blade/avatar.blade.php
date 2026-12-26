@props(['name', 'src' => null, 'size' => 'md'])
@php
    $size = in_array($size, ['sm','md','lg'], true) ? $size : 'md';
    $initials = collect(preg_split('/\s+/u', trim($name)))->filter()->take(2)->map(fn ($part) => mb_substr($part, 0, 1))->implode('');
@endphp
<span {{ $attributes->class(['ds-avatar', 'ds-avatar-'.$size]) }}>
    @if($src)
        <img src="{{ $src }}" alt="{{ $name }}" class="size-full object-cover" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
        <span hidden role="img" aria-label="{{ $name }}">{{ mb_strtoupper($initials) }}</span>
    @else
        <span role="img" aria-label="{{ $name }}">{{ mb_strtoupper($initials) }}</span>
    @endif
</span>

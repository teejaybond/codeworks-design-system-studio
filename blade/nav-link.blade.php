@props(['href', 'current' => false, 'icon' => null])
<a href="{{ $href }}" @if($current) aria-current="page" @endif {{ $attributes->class(['ds-nav-link']) }}>
    <span class="ds-nav-icon {{ $icon ? '' : 'ds-nav-icon-fallback' }}" aria-hidden="true">{{ $icon ?? mb_strtoupper(mb_substr(trim(strip_tags((string) $slot)), 0, 1)) }}</span>
    <span class="ds-nav-text">{{ $slot }}</span>
</a>

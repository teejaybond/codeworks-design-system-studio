@props(['lines' => 3])
<div {{ $attributes->class(['ds-skeleton']) }} aria-hidden="true">
    @for($i = 0; $i < max(1, min(10, (int) $lines)); $i++)<span></span>@endfor
</div>

@props(['elevation' => 'raised'])
<section {{ $attributes->class(['ds-card', 'ds-card-flat' => $elevation === 'flat']) }}>
    @isset($header)<header class="ds-card-header">{{ $header }}</header>@endisset
    {{ $slot }}
    @isset($footer)<footer class="ds-card-footer">{{ $footer }}</footer>@endisset
</section>

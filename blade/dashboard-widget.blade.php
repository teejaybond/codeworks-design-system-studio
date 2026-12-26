@props(['title', 'description' => null, 'span' => 'half'])
@php($span = in_array($span, ['quarter','third','half','two-thirds','full'], true) ? $span : 'half')
<section {{ $attributes->class(['ds-dashboard-widget', 'ds-widget-'.$span]) }}>
    <header><div><h2>{{ $title }}</h2>@if($description)<p>{{ $description }}</p>@endif</div>@isset($actions){{ $actions }}@endisset</header>{{ $slot }}
</section>

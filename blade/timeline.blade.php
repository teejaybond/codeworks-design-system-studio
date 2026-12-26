@props(['items' => []])
<ol {{ $attributes->class(['ds-timeline']) }}>@foreach($items as $item)
    <li><span class="ds-timeline-dot" aria-hidden="true"></span><div><strong>{{ $item['title'] }}</strong>
        @if(!empty($item['detail']))<p class="text-muted">{{ $item['detail'] }}</p>@endif
        @if(!empty($item['time']))<small class="text-muted">{{ $item['time'] }}</small>@endif
    </div></li>
@endforeach</ol>

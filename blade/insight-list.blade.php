@props(['items' => [], 'emptyMessage' => 'Nothing needs attention.'])
@if(count($items))
<ul {{ $attributes->class(['ds-insight-list']) }}>
    @foreach($items as $item)
        @php($tone = in_array($item['tone'] ?? '', ['info','success','warning','danger'], true) ? $item['tone'] : 'info')
        <li>
            @if(!empty($item['href']))<a href="{{ $item['href'] }}">@else<div>@endif
                <span class="ds-insight-dot ds-insight-{{ $tone }}" aria-hidden="true"></span>
                <span><strong>{{ $item['title'] }}</strong>@if(!empty($item['description']))<small>{{ $item['description'] }}</small>@endif</span>
            @if(!empty($item['href']))</a>@else</div>@endif
        </li>
    @endforeach
</ul>
@else
<p {{ $attributes->class(['ds-insight-empty']) }}>{{ $emptyMessage }}</p>
@endif

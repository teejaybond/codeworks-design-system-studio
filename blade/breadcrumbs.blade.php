@props(['items' => []])
<nav aria-label="Breadcrumb"><ol class="ds-breadcrumbs">
    @foreach($items as $item)
        <li class="inline-flex items-center gap-2">
            @unless($loop->first)<span aria-hidden="true">/</span>@endunless
            @if($loop->last)<span aria-current="page">{{ $item['label'] }}</span>
            @elseif(isset($item['href']))<a href="{{ $item['href'] }}">{{ $item['label'] }}</a>
            @else{{ $item['label'] }}@endif
        </li>
    @endforeach
</ol></nav>

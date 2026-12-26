@props(['items' => []])
<dl {{ $attributes->class(['ds-description-list']) }}>@foreach($items as $item)<div><dt>{{ $item['label'] }}</dt><dd>{{ $item['value'] }}</dd></div>@endforeach</dl>

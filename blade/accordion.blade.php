@props(['items' => []])
<div {{ $attributes->class(['ds-accordion']) }}>@foreach($items as $item)
    <details><summary>{{ $item['title'] }}</summary><div>{{ $item['content'] }}</div></details>
@endforeach</div>

@props(['title', 'data' => [], 'type' => 'bar'])
@php
    $keys = array_values(array_filter(['series','x','y','low','q1','median','q3','high'], fn ($key) => count(array_filter($data, fn ($d) => isset($d[$key]))) > 0));
@endphp
<figure {{ $attributes->class(['ds-chart']) }} x-data="dsChart({ type: @js($type), data: @js($data), title: @js($title) })">
    <figcaption>{{ $title }}</figcaption>
    <div class="ds-chart-visual" x-html="svg"></div>
    <ul class="ds-chart-legend">
        @foreach($data as $i => $point)
            <li><span x-bind:style="{ backgroundColor: color({{ $i }}) }"></span>{{ $point['label'] }}{{ isset($point['series']) ? ' · '.$point['series'] : '' }} <strong>{{ $point['value'] }}</strong></li>
        @endforeach
    </ul>
    <details class="ds-chart-data"><summary>View data table</summary><div class="ds-table-wrap"><table class="ds-table">
        <thead><tr><th scope="col">Label</th><th scope="col">Value</th>@foreach($keys as $key)<th scope="col">{{ $key }}</th>@endforeach</tr></thead>
        <tbody>@foreach($data as $point)<tr><td>{{ $point['label'] }}</td><td>{{ $point['value'] }}</td>@foreach($keys as $key)<td>{{ $point[$key] ?? '—' }}</td>@endforeach</tr>@endforeach</tbody>
    </table></div></details>
</figure>

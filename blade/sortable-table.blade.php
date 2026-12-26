@props(['rows' => [], 'columns' => [], 'caption' => 'Data table'])
<x-data-table :rows="$rows" :columns="$columns" :caption="$caption" :searchable="false" {{ $attributes }} />

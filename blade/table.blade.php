@props(['caption' => 'Data table'])
<div class="ds-table-wrap" {{ $attributes }}><table class="ds-table"><caption class="sr-only">{{ $caption }}</caption>{{ $slot }}</table></div>

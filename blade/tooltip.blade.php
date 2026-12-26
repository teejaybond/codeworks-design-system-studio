@props(['id', 'text'])
<span class="ds-tooltip-wrap">
    <span aria-describedby="{{ $id }}" tabindex="0">{{ $slot }}</span>
    <span role="tooltip" id="{{ $id }}" class="ds-tooltip">{{ $text }}</span>
</span>

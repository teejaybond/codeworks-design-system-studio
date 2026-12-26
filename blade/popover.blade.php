@props(['label', 'id'])
<div class="ds-popover-wrap" x-data="{ open: false }" x-on:click.outside="open = false" x-on:keydown.escape="open = false; $refs.trigger.focus()">
    <button type="button" class="ds-nav-link" x-ref="trigger" x-bind:aria-expanded="open" aria-controls="{{ $id }}" x-on:click="open = !open">{{ $label }}</button>
    <div id="{{ $id }}" class="ds-popover-panel" x-show="open" x-cloak>{{ $slot }}</div>
</div>

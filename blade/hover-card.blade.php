@props(['label'])
<div class="ds-popover-wrap">
    <button type="button" class="ds-nav-link">{{ $label }}</button>
    <div class="ds-popover-panel ds-hover-card">{{ $slot }}</div>
</div>

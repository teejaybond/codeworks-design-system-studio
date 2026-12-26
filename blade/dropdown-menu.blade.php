@props(['label'])
<details {{ $attributes->class(['ds-menu']) }}><summary>{{ $label }}</summary><div class="ds-menu-panel">{{ $slot }}</div></details>

@props(['label' => 'Actions'])
<div x-on:contextmenu.prevent="$refs.menu.open = true" {{ $attributes }}>
    <details x-ref="menu" class="ds-menu"><summary>{{ $label }}</summary><div class="ds-menu-panel">{{ $slot }}</div></details>
</div>

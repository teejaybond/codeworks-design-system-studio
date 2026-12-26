@props(['label' => 'Navigation'])
<details {{ $attributes->class(['ds-menu', 'sm:hidden']) }}><summary>{{ $label }}</summary><nav aria-label="{{ $label }}" class="ds-menu-panel">{{ $slot }}</nav></details>

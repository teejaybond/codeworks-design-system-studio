@props(['collapsible' => false, 'label' => 'Sidebar navigation'])
<aside {{ $attributes->class(['ds-sidebar']) }} x-data="{ collapsed: false }" x-bind:data-collapsed="collapsed">
    @if($collapsible)<button type="button" class="ds-nav-link" x-bind:aria-expanded="!collapsed" x-on:click="collapsed = !collapsed"
        x-bind:aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'">
        <span aria-hidden="true" x-text="collapsed ? '›' : '‹'"></span><span x-show="!collapsed">Collapse sidebar</span>
    </button>@endif
    <nav aria-label="{{ $label }}" class="grid gap-1">{{ $slot }}</nav>
</aside>

@props(['id', 'title', 'description' => null, 'placement' => 'center', 'alert' => false])
@php($placement = in_array($placement, ['center', 'right', 'bottom'], true) ? $placement : 'center')
<div x-data x-on:open-dialog.window="if ($event.detail.id === @js($id)) $refs.dialog.showModal()"
    x-on:close-dialog="if ($event.detail.id === @js($id)) $refs.dialog.close()">
    <dialog x-ref="dialog" id="{{ $id }}" role="{{ $alert ? 'alertdialog' : 'dialog' }}"
        aria-labelledby="{{ $id }}-title" @if($description) aria-describedby="{{ $id }}-description" @endif
        {{ $attributes->class(['ds-dialog', 'ds-drawer' => $placement === 'right', 'ds-sheet' => $placement === 'bottom']) }}
        x-on:click="if (!@js($alert) && $event.target === $el) { const r = $el.getBoundingClientRect(); if ($event.clientX < r.left || $event.clientX > r.right || $event.clientY < r.top || $event.clientY > r.bottom) $el.close() }">
        <header class="ds-dialog-header"><div>
            <h2 id="{{ $id }}-title" class="ds-dialog-title">{{ $title }}</h2>
            @if($description)<p id="{{ $id }}-description" class="ds-dialog-description">{{ $description }}</p>@endif
        </div><button type="button" class="ds-dialog-close" aria-label="Close dialog" x-on:click="$refs.dialog.close()">×</button></header>
        <div>{{ $slot }}</div>
        @isset($footer)<footer class="ds-form-actions mt-5">{{ $footer }}</footer>@endisset
    </dialog>
</div>

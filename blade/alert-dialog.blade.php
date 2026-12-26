@props(['id', 'title', 'description', 'confirmLabel' => 'Confirm'])
<x-dialog :id="$id" :title="$title" :description="$description" :alert="true" {{ $attributes }}>
    <x-slot:footer>
        <button type="button" class="ds-button ds-secondary" x-on:click="$dispatch('close-dialog', { id: @js($id) })">Cancel</button>
        <button type="button" class="ds-button ds-danger" x-on:click="$dispatch('dialog-confirmed', { id: @js($id) }); $refs.dialog?.close()">{{ $confirmLabel }}</button>
    </x-slot:footer>
</x-dialog>

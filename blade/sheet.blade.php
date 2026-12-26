@props(['id', 'title', 'description' => null])
<x-dialog :id="$id" :title="$title" :description="$description" placement="bottom" {{ $attributes }}>
    {{ $slot }}
    @isset($footer)
        <x-slot:footer>{{ $footer }}</x-slot:footer>
    @endisset
</x-dialog>

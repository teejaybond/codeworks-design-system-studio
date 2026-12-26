@props(['id', 'label', 'hint' => null, 'error' => null, 'accept' => null, 'multiple' => false, 'disabled' => false, 'dropzone' => false])
@php($description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : '')))
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <div x-data="{ files: [], dragging: false, update(input) { this.files = Array.from(input.files) }, drop(event, input) {
            this.dragging = false;
            if (@js($disabled)) return;
            const transfer = new DataTransfer();
            const dropped = Array.from(event.dataTransfer.files);
            (@js($multiple) ? dropped : dropped.slice(0, 1)).forEach(file => transfer.items.add(file));
            input.files = transfer.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }, remove(index, input) {
            const transfer = new DataTransfer();
            this.files.filter((file, i) => i !== index).forEach(file => transfer.items.add(file));
            input.files = transfer.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
        } }">
        <div @if($dropzone) class="ds-upload-zone" x-bind:data-dragging="dragging"
            x-on:dragover.prevent="if (!@js($disabled)) dragging = true"
            x-on:dragleave="if (!$el.contains($event.relatedTarget)) dragging = false"
            x-on:drop.prevent="drop($event, $refs.file)" @endif>
            @if($dropzone)<p class="ds-upload-title">Drop files here</p>@endif
            <input id="{{ $id }}" type="file" x-ref="file" x-on:change="update($el)"
                {{ $attributes->class(['ds-file-input']) }} @if($accept) accept="{{ $accept }}" @endif
                @multiple($multiple) @disabled($disabled)
                @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif>
            <label for="{{ $id }}" class="ds-file-trigger">{{ $dropzone ? 'Browse files' : 'Choose file' }}</label>
        </div>
        <ul class="ds-upload-list mt-2">
            <template x-for="(file, index) in files" x-bind:key="index">
                <li class="ds-upload-item"><span class="ds-upload-name" x-text="file.name"></span>
                    <button type="button" class="text-brand-700" x-bind:aria-label="'Remove ' + file.name"
                        x-on:click="remove(index, $refs.file)" @disabled($disabled)>Remove</button>
                </li>
            </template>
        </ul>
    </div>
</x-form-field>

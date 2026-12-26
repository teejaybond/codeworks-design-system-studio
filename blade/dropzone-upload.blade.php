@props(['id', 'label', 'hint' => null, 'error' => null, 'accept' => null, 'multiple' => false, 'disabled' => false])
<x-file-upload :id="$id" :label="$label" :hint="$hint" :error="$error" :accept="$accept" :multiple="$multiple" :disabled="$disabled" :dropzone="true" {{ $attributes }} />

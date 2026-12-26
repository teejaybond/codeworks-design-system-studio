@props(['id', 'label', 'options' => [], 'value' => [], 'disabled' => false, 'hint' => null, 'error' => null, 'placeholder' => 'Search options…', 'name' => null])
<x-selection-control :id="$id" :label="$label" :options="$options" :value="$value" :disabled="$disabled" :hint="$hint" :error="$error" :placeholder="$placeholder" :name="$name" :multiple="true" {{ $attributes }} />

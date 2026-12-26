@props(['id', 'label', 'options' => [], 'value' => null, 'multiple' => false, 'disabled' => false, 'hint' => null, 'error' => null, 'placeholder' => 'Search options…', 'name' => null])
@php
    $model = $attributes->wire('model');
    $description = trim(($hint ? $id.'-hint ' : '').($error ? $id.'-error' : ''));
@endphp
<x-form-field :id="$id" :label="$label" :hint="$hint" :error="$error">
    <div class="ds-combobox"
        x-data="dsSelection({ options: @js($options), value: @if($model->value()) @entangle($model) @else @js($value ?? ($multiple ? [] : '')) @endif, multiple: @js($multiple), disabled: @js($disabled) })"
        x-on:focusout="if (!$el.contains($event.relatedTarget)) close()">
        <div class="ds-combobox-control" data-invalid="{{ $error ? 'true' : 'false' }}" data-disabled="{{ $disabled ? 'true' : 'false' }}">
            @if($multiple)
                <template x-for="option in selected" x-bind:key="option.value">
                    <span class="ds-selection-chip"><span x-text="option.label"></span>
                        <button type="button" x-bind:aria-label="'Remove ' + option.label" x-on:click="remove(option.value)" @disabled($disabled)>×</button>
                    </span>
                </template>
            @endif
            <input id="{{ $id }}" role="combobox" autocomplete="off" aria-autocomplete="list"
                aria-controls="{{ $id }}-options" x-bind:aria-expanded="open"
                x-bind:aria-activedescendant="open && active >= 0 ? '{{ $id }}-option-' + active : null"
                x-bind:value="display" placeholder="{{ $placeholder }}" @disabled($disabled)
                @if($error) aria-invalid="true" @endif @if($description) aria-describedby="{{ $description }}" @endif
                x-on:focus="open = true" x-on:click="open = true"
                x-on:input="query = $event.target.value; open = true; active = -1"
                x-on:keydown="keydown($event)">
        </div>
        <ul id="{{ $id }}-options" role="listbox" aria-label="{{ $label }}" @if($multiple) aria-multiselectable="true" @endif
            class="ds-options" x-show="open" x-cloak>
            <template x-for="(option, index) in filtered" x-bind:key="option.value">
                <li role="option" class="ds-option" x-bind:id="'{{ $id }}-option-' + index"
                    x-bind:aria-selected="values.includes(option.value)" x-bind:aria-disabled="option.disabled || null"
                    x-bind:data-active="active === index" x-on:mousedown.prevent x-on:click="choose(option)">
                    <span x-text="option.label"></span><span aria-hidden="true" x-show="values.includes(option.value)">✓</span>
                </li>
            </template>
            <li class="ds-options-empty" role="presentation" x-show="!filtered.length">No results found</li>
        </ul>
        @if($name)
            <template x-for="item in values" x-bind:key="item">
                <input type="hidden" name="{{ $name }}{{ $multiple ? '[]' : '' }}" x-bind:value="item" @disabled($disabled)>
            </template>
        @endif
    </div>
</x-form-field>

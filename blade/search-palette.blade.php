@props(['id', 'items' => [], 'label' => 'Search workspace'])
<div {{ $attributes }} x-data="dsSearchPalette({ items: @js($items) })" x-on:keydown.window="shortcut($event)">
    <button type="button" class="ds-search-trigger" aria-haspopup="dialog" x-on:click="open()"><span>{{ $label }}…</span><kbd>Ctrl / ⌘ K</kbd></button>
    <dialog class="ds-search-palette" x-ref="dialog" aria-label="{{ $label }}" x-on:click.self="$el.close()">
        <div class="ds-search-input"><input type="search" role="combobox" aria-label="{{ $label }}" aria-expanded="true"
            aria-autocomplete="list" aria-controls="{{ $id }}-results" x-bind:aria-activedescendant="results.length ? @js($id).concat('-option-', active) : null"
            x-ref="query" x-model="query" x-on:input="active = 0" x-on:keydown.arrow-down.prevent="move(1)"
            x-on:keydown.arrow-up.prevent="move(-1)" x-on:keydown.enter.prevent="choose(results[active])" placeholder="{{ $label }}…">
            <button type="button" x-on:click="$refs.dialog.close()" aria-label="Close search">Esc</button>
        </div>
        <div class="ds-search-results" id="{{ $id }}-results" x-ref="results" role="listbox" aria-label="Search results">
            <template x-for="(item, index) in results" x-bind:key="item.id">
                <div role="option" x-bind:id="@js($id).concat('-option-', index)" x-bind:aria-selected="active === index"
                    x-on:click="choose(item)" x-on:mousemove="active = index" x-on:mousedown.prevent>
                    <strong x-text="item.label"></strong><small x-text="item.description || ''"></small>
                </div>
            </template>
            <p x-show="!results.length" x-cloak>No matching results.</p>
        </div>
        <footer>↑ ↓ Navigate · Enter Select · Esc Close</footer>
    </dialog>
</div>

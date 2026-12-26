@props(['tabs' => [], 'id', 'selected' => 0, 'vertical' => false])
<div x-data="{ selected: {{ (int) $selected }}, move(direction) {
        const buttons = Array.from(this.$refs.tablist.querySelectorAll('button:not(:disabled)'));
        if (!buttons.length) return;
        const index = buttons.indexOf(document.activeElement);
        const next = direction === 'first' ? 0 : direction === 'last' ? buttons.length - 1 : (index + direction + buttons.length) % buttons.length;
        buttons[next].focus(); buttons[next].click();
    } }" {{ $attributes }}>
    <div role="tablist" aria-label="Sections" aria-orientation="{{ $vertical ? 'vertical' : 'horizontal' }}" x-ref="tablist"
        class="ds-tabs {{ $vertical ? 'flex-col' : '' }}"
        x-on:keydown.left.prevent="if (!@js($vertical)) move(-1)" x-on:keydown.right.prevent="if (!@js($vertical)) move(1)"
        x-on:keydown.up.prevent="if (@js($vertical)) move(-1)" x-on:keydown.down.prevent="if (@js($vertical)) move(1)"
        x-on:keydown.home.prevent="move('first')" x-on:keydown.end.prevent="move('last')">
        @foreach($tabs as $tab)
            <button type="button" role="tab" id="{{ $id }}-tab-{{ $loop->index }}" aria-controls="{{ $id }}-panel-{{ $loop->index }}"
                x-bind:aria-selected="selected === {{ $loop->index }}" x-bind:tabindex="selected === {{ $loop->index }} ? 0 : -1"
                x-on:click="selected = {{ $loop->index }}" class="ds-tab" @disabled($tab['disabled'] ?? false)>{{ $tab['label'] }}</button>
        @endforeach
    </div>
    @foreach($tabs as $tab)
        <div role="tabpanel" id="{{ $id }}-panel-{{ $loop->index }}" aria-labelledby="{{ $id }}-tab-{{ $loop->index }}"
            x-show="selected === {{ $loop->index }}" x-cloak tabindex="0" class="mt-4">{{ $tab['content'] ?? '' }}</div>
    @endforeach
</div>

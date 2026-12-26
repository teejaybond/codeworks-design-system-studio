@props(['commands' => [], 'event' => 'open-command-palette'])
<div x-data="{ query: '' }" x-on:{{ $event }}.window="$refs.dialog.showModal()">
    <dialog x-ref="dialog" class="ds-command" aria-label="Command palette" x-on:close="query = ''">
        <input autofocus class="ds-input" placeholder="Search commands…" aria-label="Search commands" x-model="query">
        <div class="mt-2 grid gap-1">
            @foreach($commands as $command)
                <a href="{{ $command['href'] }}" class="ds-menu-item" x-show="@js(strtolower($command['label'])).includes(query.toLowerCase())"
                    x-on:click="$refs.dialog.close()">{{ $command['label'] }}</a>
            @endforeach
        </div>
        <button type="button" class="ds-nav-link" x-on:click="$refs.dialog.close()">Close</button>
    </dialog>
</div>

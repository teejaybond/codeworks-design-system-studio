@props(['name', 'role', 'initials', 'items' => []])
<details {{ $attributes->class(['ds-account-menu']) }} x-data
    x-on:click.outside="$el.open = false" x-on:keydown.escape="$el.open = false; $el.querySelector('summary').focus()">
    <summary><span class="ds-account-avatar" aria-hidden="true">{{ $initials }}</span><span><strong>{{ $name }}</strong><small>{{ $role }}</small></span><span aria-hidden="true">⌃</span></summary>
    <div class="ds-account-popover">
        @foreach($items as $item)
            @if(!empty($item['href']))
                <a href="{{ $item['href'] }}" @class(['ds-account-danger' => $item['danger'] ?? false])>{{ $item['label'] }}</a>
            @else
                <button type="button" @class(['ds-account-danger' => $item['danger'] ?? false])
                    x-on:click="$dispatch('account-action', { action: @js($item['key']) }); $el.closest('details').open = false">{{ $item['label'] }}</button>
            @endif
        @endforeach
    </div>
</details>

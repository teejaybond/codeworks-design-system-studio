@props(['brand', 'workspace', 'items' => []])
<div {{ $attributes->class(['ds-shell']) }}>
    <aside class="ds-shell-sidebar">
        <div class="ds-shell-brand">{{ $brand }}</div><div class="ds-shell-workspace">{{ $workspace }}</div>
        <p class="ds-shell-label">Dashboards</p>
        <nav class="ds-shell-nav" aria-label="Workspace navigation">
            @foreach($items as $item)
                <a href="{{ $item['href'] }}" @if($item['active'] ?? false) aria-current="page" @endif>{{ $item['label'] }}</a>
            @endforeach
        </nav>
        @isset($account)<div class="ds-shell-account">{{ $account }}</div>@endisset
    </aside>
    <div class="ds-shell-body">
        <header class="ds-shell-toolbar">
            <details class="ds-shell-mobile"><summary>Navigation</summary><div>
                <nav class="ds-shell-nav" aria-label="Mobile workspace navigation">
                    @foreach($items as $item)
                        <a href="{{ $item['href'] }}" @if($item['active'] ?? false) aria-current="page" @endif>{{ $item['label'] }}</a>
                    @endforeach
                </nav>
                @isset($account)<div class="ds-shell-mobile-account">{{ $account }}</div>@endisset
            </div></details>
            <span class="ds-shell-context">{{ $workspace }}</span><div class="ds-shell-tools">@isset($toolbar){{ $toolbar }}@endisset</div>
        </header>
        {{ $slot }}
    </div>
</div>

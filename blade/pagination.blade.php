@props(['paginator'])
@if($paginator->hasPages())
    @php
        $page = $paginator->currentPage();
        $last = $paginator->lastPage();
        $pages = collect([1, $page - 1, $page, $page + 1, $last])->filter(fn ($n) => $n >= 1 && $n <= $last)->unique()->sort()->values();
    @endphp
    <nav aria-label="Pagination" {{ $attributes->class(['ds-pagination']) }}>
        @if($page > 1)<a class="ds-nav-link" href="{{ $paginator->url($page - 1) }}">Previous</a>
        @else<span class="ds-nav-link opacity-50">Previous</span>@endif
        @foreach($pages as $index => $n)
            @if($index > 0 && $n - $pages[$index - 1] > 1)<span class="px-1">…</span>@endif
            <a class="ds-nav-link" href="{{ $paginator->url($n) }}" @if($n === $page) aria-current="page" @endif>{{ $n }}</a>
        @endforeach
        @if($page < $last)<a class="ds-nav-link" href="{{ $paginator->url($page + 1) }}">Next</a>
        @else<span class="ds-nav-link opacity-50">Next</span>@endif
    </nav>
@endif

@props(['code', 'language' => null])
<pre {{ $attributes->class(['ds-code']) }} @if($language) aria-label="{{ $language }} code" @endif><code>{{ $code }}</code></pre>

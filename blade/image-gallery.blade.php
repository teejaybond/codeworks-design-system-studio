@props(['images' => []])
<div {{ $attributes->class(['ds-gallery']) }}>@foreach($images as $image)
    <figure><img src="{{ $image['src'] }}" alt="{{ $image['alt'] }}" loading="lazy">
        @if(!empty($image['caption']))<figcaption class="mt-1 text-sm text-muted">{{ $image['caption'] }}</figcaption>@endif
    </figure>
@endforeach</div>

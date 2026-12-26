@props(['tone' => 'info'])
@php($tone = in_array($tone, ['info','success','warning','error'], true) ? $tone : 'info')
<span {{ $attributes->class(['ds-badge', 'ds-badge-'.$tone]) }}>{{ $slot }}</span>

@props(['tone' => 'info'])
@php($tone = in_array($tone, ['info','success','warning','error'], true) ? $tone : 'info')
<div role="{{ $tone === 'error' ? 'alert' : 'status' }}" {{ $attributes->class(['ds-alert', 'ds-alert-'.$tone]) }}>{{ $slot }}</div>

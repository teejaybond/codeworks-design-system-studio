@props(['value' => 0, 'label' => 'Progress'])
@php($percent = max(0, min(100, (float) $value)))
<div {{ $attributes->class(['ds-feedback-progress']) }}>
    <div class="ds-feedback-label"><span>{{ $label }}</span><span>{{ round($percent) }}%</span></div>
    <div class="ds-progress-track" role="progressbar" aria-label="{{ $label }}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="{{ $percent }}"><div style="width: {{ $percent }}%"></div></div>
</div>

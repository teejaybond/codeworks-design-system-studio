@props(['steps' => [], 'current'])
<ol aria-label="Progress" {{ $attributes->class(['ds-stepper']) }}>
    @foreach($steps as $step)
        <li class="ds-step" @if($step['id'] === $current) aria-current="step" @endif>
            <span class="ds-step-number">{{ $loop->iteration }}</span>{{ $step['label'] }}
        </li>
    @endforeach
</ol>

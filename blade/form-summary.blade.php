@props(['issues' => [], 'title' => 'Please review the following fields'])
@if(count($issues))
    <div role="alert" {{ $attributes->class(['ds-form-summary']) }}>
        <strong>{{ $title }}</strong>
        <ul>
            @foreach($issues as $issue)
                <li><a href="#{{ $issue['field'] }}">{{ $issue['message'] }}</a></li>
            @endforeach
        </ul>
    </div>
@endif

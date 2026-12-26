<?php

namespace App\Livewire;

use Livewire\Component;

// Copy to app/Livewire. Sample values demonstrate reactive rendering only.
class WorkspaceOverview extends Component
{
    public string $period = 'month';

    public function render()
    {
        $period = in_array($this->period, ['week', 'month', 'quarter'], true)
            ? $this->period : 'month';

        $metrics = match ($period) {
            'week' => [['label' => 'Completed projects', 'value' => 4]],
            'quarter' => [['label' => 'Completed projects', 'value' => 42]],
            default => [['label' => 'Completed projects', 'value' => 16]],
        };

        return view('livewire.workspace-overview', compact('metrics'));
    }
}

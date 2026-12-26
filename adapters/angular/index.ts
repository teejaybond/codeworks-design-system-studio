import { Component, Input } from '@angular/core';

@Component({
  selector: 'studio-button',
  standalone: true,
  template: `<button [type]="type" [disabled]="disabled" [class]="'ds-button ds-' + variant"><ng-content /></button>`,
})
export class StudioButton {
  @Input() variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
}

@Component({
  selector: 'studio-badge',
  standalone: true,
  template: `<span [class]="'ds-badge ds-badge-' + tone"><ng-content /></span>`,
})
export class StudioBadge {
  @Input() tone: 'info' | 'success' | 'warning' | 'error' = 'info';
}

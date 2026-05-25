import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="show" [class]="'alert alert-' + type + ' alert-dismissible fade show'" role="alert">
      <span>{{ message }}</span>
      <button type="button" class="btn-close" (click)="close.emit()" aria-label="Close"></button>
    </div>
  `,
  styles: [`
    .alert { margin: 1rem 0; padding: 0.75rem 1.25rem; border-radius: 0.375rem; }
    .alert-success { background-color: #d1fae5; color: #065f46; border: 1px solid #a7f3d0; }
    .alert-error { background-color: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
    .alert-info { background-color: #dbeafe; color: #1e40af; border: 1px solid #bfdbfe; }
    .btn-close { float: right; background: none; border: none; font-size: 1.25rem; cursor: pointer; }
  `]
})
export class AlertComponent {
  @Input() show = true;
  @Input() type: 'success' | 'error' | 'info' = 'info';
  @Input() message = '';
  @Output() close = new EventEmitter<void>();
}
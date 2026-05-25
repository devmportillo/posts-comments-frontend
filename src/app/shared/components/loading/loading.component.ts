import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center justify-center p-8" *ngIf="show">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p class="mt-3 text-gray-600">{{ message }}</p>
    </div>
  `,
  styles: []
})
export class LoadingComponent {
  @Input() show = true;
  @Input() message = 'Cargando...';
}
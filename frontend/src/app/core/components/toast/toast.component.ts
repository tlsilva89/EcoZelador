import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed bottom-8 right-8 z-9999 flex flex-col gap-3 pointer-events-none">
      @for (toast of toastService.toasts(); track $index) {
        <div class="px-6 py-4 rd-xl shadow-2xl text-white transition-all transform pointer-events-auto animate-fade-in flex items-center gap-3 backdrop-blur-md font-medium min-w-[300px]"
             [class]="getBgClass(toast.type)">
          <div [class]="getIconClass(toast.type)" class="text-2xl"></div>
          {{ toast.message }}
        </div>
      }
    </div>
  `
})
export class ToastComponent {
  toastService = inject(ToastService);

  getBgClass(type: string): string {
    switch (type) {
      case 'success': return 'bg-accent/95 text-primary border border-emerald-300';
      case 'error': return 'bg-health/95 border border-red-400';
      case 'info': default: return 'bg-primary/95 border border-gray-600';
    }
  }

  getIconClass(type: string): string {
    switch (type) {
      case 'success': return 'i-ph-check-circle-fill';
      case 'error': return 'i-ph-warning-circle-fill';
      case 'info': default: return 'i-ph-info-fill';
    }
  }
}
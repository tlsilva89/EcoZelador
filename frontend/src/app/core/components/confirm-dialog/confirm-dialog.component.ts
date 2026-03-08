import { Component, inject } from '@angular/core';
import { ConfirmDialogService } from '../../services/confirm-dialog.service';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (dialogService.currentDialog(); as dialog) {
      <div class="fixed inset-0 bg-primary/60 flex items-center justify-center z-9999 backdrop-blur-md pointer-events-auto px-4">
        <div class="bg-white p-8 rd-3xl shadow-2xl max-w-sm w-full animate-fade-in border border-gray-100 text-center relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-health to-red-400"></div>
          
          <div class="w-16 h-16 bg-red-50 rd-full flex items-center justify-center mx-auto mb-6">
            <div class="i-ph-warning-bold text-3xl text-health"></div>
          </div>
          
          <h3 class="text-2xl font-extrabold text-primary mb-3 tracking-tight">Atenção</h3>
          <p class="text-gray-500 mb-8 font-medium leading-relaxed">{{ dialog.message }}</p>
          
          <div class="flex flex-col gap-3">
            <button (click)="dialogService.close(true)" class="w-full py-4 rd-xl bg-health text-white hover:bg-red-600 transition-colors font-bold cursor-pointer shadow-lg shadow-red-500/20 flex justify-center items-center gap-2">
              <div class="i-ph-check-bold"></div>
              <span>Confirmar</span>
            </button>
            <button (click)="dialogService.close(false)" class="w-full py-4 rd-xl bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors font-bold cursor-pointer border border-gray-200">Cancelar</button>
          </div>
        </div>
      </div>
    }
  `
})
export class ConfirmDialogComponent {
  dialogService = inject(ConfirmDialogService);
}
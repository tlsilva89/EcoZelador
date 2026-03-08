import { Injectable, signal } from '@angular/core';

export interface DialogConfig {
  message: string;
  resolve: (value: boolean) => void;
}

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  currentDialog = signal<DialogConfig | null>(null);

  confirm(message: string): Promise<boolean> {
    return new Promise((resolve) => {
      this.currentDialog.set({ message, resolve });
    });
  }

  close(result: boolean) {
    const dialog = this.currentDialog();
    if (dialog) {
      dialog.resolve(result);
      this.currentDialog.set(null);
    }
  }
}
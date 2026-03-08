import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro.component.html'
})
export class CadastroComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  cadastroForm = this.fb.group({
    nome: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
    isGestor: [false]
  });

  onSubmit() {
    if (this.cadastroForm.valid) {
      this.authService.cadastro(this.cadastroForm.value as any).subscribe({
        next: () => {
          this.toast.success('Cadastro realizado com sucesso! Faça login.');
          this.router.navigate(['/login']);
        },
        error: (err: any) => {
          this.toast.error(err.error || 'Erro ao realizar cadastro.');
        }
      });
    }
  }
}
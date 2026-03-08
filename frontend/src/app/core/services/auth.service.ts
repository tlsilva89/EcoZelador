import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../config/environment';
import { LoginRequest, CadastroRequest, AuthResponse } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  token = signal<string | null>(localStorage.getItem('eco_token'));
  userName = signal<string | null>(localStorage.getItem('eco_user'));
  userRole = signal<string | null>(localStorage.getItem('eco_role'));

  login(credentials: LoginRequest) {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, credentials).pipe(
      tap(res => {
        this.token.set(res.token);
        this.userName.set(res.nome);
        this.userRole.set(res.papel);
        localStorage.setItem('eco_token', res.token);
        localStorage.setItem('eco_user', res.nome);
        localStorage.setItem('eco_role', res.papel);
        this.router.navigate(['/dashboard']);
      })
    );
  }

  cadastro(data: CadastroRequest) {
    return this.http.post(`${environment.apiUrl}/auth/cadastro`, data);
  }

  logout() {
    this.token.set(null);
    this.userName.set(null);
    this.userRole.set(null);
    localStorage.removeItem('eco_token');
    localStorage.removeItem('eco_user');
    localStorage.removeItem('eco_role');
    this.router.navigate(['/login']);
  }

  isLoggedIn() {
    return this.token() !== null;
  }
}
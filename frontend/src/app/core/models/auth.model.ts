export interface AuthResponse {
  token: string;
  nome: string;
  email: string;
  papel: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface CadastroRequest {
  nome: string;
  email: string;
  senha: string;
  isGestor: boolean;
}
export interface OcorrenciaResponse {
  id: string;
  titulo: string;
  descricao?: string;
  latitude: number;
  longitude: number;
  risco: string;
  dataCriacao: string;
  resolvido: boolean;
}

export interface RelatoRequest {
  titulo: string;
  descricao?: string;
  latitude: number;
  longitude: number;
  risco: number;
}
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../config/environment';
import { OcorrenciaResponse, RelatoRequest } from '../models/ocorrencia.model';

@Injectable({ providedIn: 'root' })
export class OcorrenciaService {
  private http = inject(HttpClient);

  obterOcorrencias() {
    return this.http.get<OcorrenciaResponse[]>(`${environment.apiUrl}/ocorrencia`);
  }

  registrarRelato(data: RelatoRequest) {
    return this.http.post(`${environment.apiUrl}/ocorrencia`, data, { responseType: 'text' });
  }

  resolverOcorrencia(id: string) {
    return this.http.patch(`${environment.apiUrl}/ocorrencia/${id}/resolver`, {}, { responseType: 'text' });
  }
}
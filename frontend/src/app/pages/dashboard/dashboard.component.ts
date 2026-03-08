import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as L from 'leaflet';
import 'leaflet-defaulticon-compatibility';
import { AuthService } from '../../core/services/auth.service';
import { OcorrenciaService } from '../../core/services/ocorrencia.service';
import { ToastService } from '../../core/services/toast.service';
import { ConfirmDialogService } from '../../core/services/confirm-dialog.service';
import { OcorrenciaResponse } from '../../core/models/ocorrencia.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  authService = inject(AuthService);
  private ocorrenciaService = inject(OcorrenciaService);
  private toast = inject(ToastService);
  private dialog = inject(ConfirmDialogService);
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  
  private map!: L.Map;
  
  modalAberto = signal(false);
  ocorrencias = signal<OcorrenciaResponse[]>([]);
  
  searchControl = new FormControl('');
  buscandoEndereco = signal(false);
  
  relatoForm = this.fb.group({
    titulo: ['', Validators.required],
    descricao: [''],
    risco: [0, Validators.required],
    latitude: [0],
    longitude: [0]
  });

  ngOnInit() {
    setTimeout(() => {
      this.initMap();
      this.carregarOcorrencias();
    }, 100);
  }

  private initMap() {
    this.map = L.map('map', {
      center: [-23.1857, -45.8892],
      zoom: 13,
      zoomControl: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(this.map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);
    
    this.map.invalidateSize();
  }

  private carregarOcorrencias() {
    this.map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        layer.remove();
      }
    });

    const pinPendente = L.divIcon({
      className: '',
      html: `<div style="width: 32px; height: 32px; background-color: #FF3B30; border: 3px solid white; border-radius: 50%; box-shadow: 0 4px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-family: sans-serif; font-size: 16px;">!</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });

    const pinResolvido = L.divIcon({
      className: '',
      html: `<div style="width: 32px; height: 32px; background-color: #00D89B; border: 3px solid white; border-radius: 50%; box-shadow: 0 4px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: #0F2922; font-weight: bold; font-family: sans-serif; font-size: 16px;">✓</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });

    this.ocorrenciaService.obterOcorrencias().subscribe(res => {
      this.ocorrencias.set(res);
      res.forEach(oc => {
        const icone = oc.resolvido ? pinResolvido : pinPendente;
        const statusTexto = oc.resolvido ? '<span style="color: #00D89B; font-weight: bold;">Resolvido</span>' : '<span style="color: #FF3B30; font-weight: bold;">Pendente</span>';

        L.marker([oc.latitude, oc.longitude], { icon: icone })
          .addTo(this.map)
          .bindPopup(`
            <div style="text-align: center; min-width: 160px; padding: 4px;">
              <b style="font-size: 15px; color: #0F2922; display: block; margin-bottom: 4px;">${oc.titulo}</b>
              <div style="font-size: 12px; color: #6b7280; margin-bottom: 4px;">Risco: ${this.obterTextoRisco(oc.risco)}</div>
              <div style="font-size: 12px; background: #f3f4f6; padding: 4px; border-radius: 4px;">Status: ${statusTexto}</div>
            </div>
          `);
      });
    });
  }

  buscarEndereco() {
    const query = this.searchControl.value;
    if (!query || query.trim() === '') return;

    this.buscandoEndereco.set(true);
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;

    this.http.get<any[]>(url).subscribe({
      next: (resultados) => {
        this.buscandoEndereco.set(false);
        if (resultados && resultados.length > 0) {
          const lat = parseFloat(resultados[0].lat);
          const lon = parseFloat(resultados[0].lon);
          this.map.flyTo([lat, lon], 17, { duration: 1.5 });
          this.toast.success('Local encontrado!');
        } else {
          this.toast.error('Endereço não encontrado.');
        }
      },
      error: () => {
        this.buscandoEndereco.set(false);
        this.toast.error('Erro ao buscar o endereço.');
      }
    });
  }

  voarParaLocal(lat: number, lng: number) {
    this.map.flyTo([lat, lng], 17, { duration: 1.5 });
  }

  resolverOcorrencia(id: string, event: Event) {
    event.stopPropagation();
    this.dialog.confirm('Deseja confirmar que a prefeitura resolveu este problema?').then(confirmado => {
      if (confirmado) {
        this.ocorrenciaService.resolverOcorrencia(id).subscribe({
          next: () => {
            this.toast.success('Incidente marcado como resolvido!');
            this.carregarOcorrencias();
          },
          error: (err) => {
            if (err.status === 200 || err.status === 204) {
              this.toast.success('Incidente marcado como resolvido!');
              this.carregarOcorrencias();
            } else {
              this.toast.error('Erro ao resolver incidente.');
            }
          }
        });
      }
    });
  }

  abrirModal() {
    const center = this.map.getCenter();
    this.relatoForm.patchValue({
      titulo: '',
      descricao: '',
      risco: 0,
      latitude: center.lat,
      longitude: center.lng
    });
    this.modalAberto.set(true);
  }

  fecharModal() {
    this.modalAberto.set(false);
    this.relatoForm.reset({ risco: 0 });
    this.searchControl.reset();
  }

  salvarRelato() {
    if (this.relatoForm.valid) {
      this.ocorrenciaService.registrarRelato(this.relatoForm.value as any).subscribe({
        next: () => {
          this.toast.success('Relato registrado com sucesso!');
          this.fecharModal();
          this.carregarOcorrencias();
        },
        error: (err) => {
          if (err.status === 200 || err.status === 201) {
            this.toast.success('Relato registrado com sucesso!');
            this.fecharModal();
            this.carregarOcorrencias();
          } else {
            this.toast.error('Erro ao registrar o relato.');
          }
        }
      });
    }
  }

  obterTextoRisco(risco: any): string {
    const r = Number(risco);
    switch(r) {
      case 0: return 'Baixo';
      case 1: return 'Moderado';
      case 2: return 'Crítico';
      default: return 'Desconhecido';
    }
  }
}
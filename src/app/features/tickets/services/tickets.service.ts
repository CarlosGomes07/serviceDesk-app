import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ticket {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  status: 'open' | 'progress' | 'done';
  dataAbertura: string;
  prioridade?: 'baixa' | 'media' | 'alta';
}

export interface SelectOption {
  label: string;
  value: string;
}

@Injectable({ providedIn: 'root' })
export class TicketsService {
  private http = inject(HttpClient);

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>('/assets/mocks/tickets.json');
  }

  getCategorias(): Observable<SelectOption[]> {
    return this.http.get<SelectOption[]>('/assets/mocks/categories.json');
  }

  getPrioridades(): Observable<SelectOption[]> {
    return this.http.get<SelectOption[]>('/assets/mocks/priorities.json');
  }
}

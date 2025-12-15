import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { TicketsService, SelectOption } from '../../services/tickets.service';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  templateUrl: './new-ticket.html',
  styleUrls: ['./new-ticket.scss'],
  providers: [MessageService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,

    ButtonModule,
    InputTextModule,
    TextareaModule,
    SelectModule,
    ToastModule
  ]
})
export class NewTicketComponent implements OnInit {
  loading = false;

  categorias: SelectOption[] = [];

  prioridades: SelectOption[] = [];

  ticket: {
    titulo: string;
    descricao: string;

    categoria: string | null;
    prioridade: 'baixa' | 'media' | 'alta' | null;
  } = {
    titulo: '',
    descricao: '',
    categoria: null,
    prioridade: null
  };

  constructor(
    private messageService: MessageService,
    private router: Router,
    private ticketsService: TicketsService
  ) {}

  ngOnInit(): void {
    this.ticketsService.getCategorias().subscribe({
      next: (data) => this.categorias = data
    });
    this.ticketsService.getPrioridades().subscribe({
      next: (data) => this.prioridades = data
    });
  }

  onSubmit(): void {
    if (this.loading) return;
    this.loading = true;

    setTimeout(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Chamado criado',
        detail: 'Seu chamado foi registrado com sucesso.'
      });
      this.loading = false;
      this.router.navigate(['/tickets']);
    }, 100);
  }
}

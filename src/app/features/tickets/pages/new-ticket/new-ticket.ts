import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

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
export class NewTicketComponent {
  loading = false;

  categorias = [
    { label: 'Hardware', value: 'Hardware' },
    { label: 'Software', value: 'Software' },
    { label: 'Rede', value: 'Rede' },
    { label: 'Telefonia', value: 'Telefonia' }
  ];

  prioridades = [
    { label: 'Baixa', value: 'baixa' },
    { label: 'Média', value: 'media' },
    { label: 'Alta', value: 'alta' }
  ];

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

  constructor(private messageService: MessageService, private router: Router) {}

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
    }, 600);
  }
}

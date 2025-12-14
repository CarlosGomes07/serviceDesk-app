import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

interface Ticket {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  status: 'open' | 'progress' | 'done';
  dataAbertura: Date;
  prioridade?: 'baixa' | 'media' | 'alta';
}

const MOCKED_TICKETS: Ticket[] = [
  {
    id: 1,
    titulo: 'Problema no computador da sala 203',
    descricao: 'O computador não está ligando. Já tentei verificar os cabos mas nada funcionou.',
    categoria: 'Hardware',
    status: 'open',
    dataAbertura: new Date('2024-01-15'),
    prioridade: 'alta'
  },
  {
    id: 2,
    titulo: 'Instalação de software Office',
    descricao: 'Preciso do pacote Office instalado no meu notebook para trabalhar nos relatórios.',
    categoria: 'Software',
    status: 'progress',
    dataAbertura: new Date('2024-01-14'),
    prioridade: 'media'
  },
  {
    id: 3,
    titulo: 'Sem acesso à internet',
    descricao: 'Não consigo acessar a internet. O cabo está conectado mas não há conexão.',
    categoria: 'Rede',
    status: 'open',
    dataAbertura: new Date('2024-01-16'),
    prioridade: 'alta'
  },
  {
    id: 4,
    titulo: 'Impressora não imprime.',
    descricao: 'A impressora do setor financeiro não está imprimindo.',
    categoria: 'Hardware',
    status: 'done',
    dataAbertura: new Date('2024-01-10'),
    prioridade: 'baixa'
  },
  {
    id: 5,
    titulo: 'Solicitação de novo mouse',
    descricao: 'O mouse da estação de trabalho está com defeito no clique duplo.',
    categoria: 'Hardware',
    status: 'open',
    dataAbertura: new Date('2024-01-17'),
    prioridade: 'baixa'
  },
  {
    id: 6,
    titulo: 'Atualização do sistema operacional',
    descricao: 'Necessário atualizar o Windows para a última versão disponível.',
    categoria: 'Software',
    status: 'progress',
    dataAbertura: new Date('2024-01-13'),
    prioridade: 'media'
  },
  {
    id: 7,
    titulo: 'Configuração de VPN',
    descricao: 'Preciso configurar acesso VPN para trabalho remoto.',
    categoria: 'Rede',
    status: 'done',
    dataAbertura: new Date('2024-01-08'),
    prioridade: 'alta'
  }
];

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    SelectModule,
    InputTextModule,
    ButtonModule,
    TooltipModule
  ],
  templateUrl: './ticket-list.html',
  styleUrls: ['./ticket-list.scss']
})

export class TicketListComponent implements OnInit {
  
  tickets: Ticket[] = [];
  
  ticketsFiltrados: Ticket[] = [];
  
  loading: boolean = true;
  
  searchTerm: string = '';
  
  selectedStatus: string | null = null;
  
  statusOptions = [
    { label: 'Aberto', value: 'open' },
    { label: 'Em Progresso', value: 'progress' },
    { label: 'Concluído', value: 'done' }
  ];


  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    
    this.tickets = [...MOCKED_TICKETS];
    
    this.ticketsFiltrados = [...this.tickets];
    this.loading = false;
  }

  filterTickets(): void {
    let resultado = this.tickets;
    
    const termo = this.searchTerm ? this.searchTerm.toLowerCase() : '';
    const status = this.selectedStatus;
    
    this.ticketsFiltrados = resultado.filter(ticket => {
      const matchesStatus = !status || ticket.status === status;
      
      const matchesSearch = !termo || 
        ticket.id.toString().includes(termo) ||
        ticket.titulo.toLowerCase().includes(termo) ||
        ticket.descricao.toLowerCase().includes(termo) ||
        ticket.categoria.toLowerCase().includes(termo);
        
      return matchesStatus && matchesSearch;
    });
    
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'open': 'Aberto',
      'progress': 'Em Progresso',
      'done': 'Concluído'
    };
    return labels[status] || status;
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'open': '#CC3D6A',
      'progress': '#355EC5',
      'done': '#508B26'
    };
    return colors[status] || '#858B99';
  }

  getStatusIcon(status: string): string {
    const icons: { [key: string]: string } = {
      'open': 'pi pi-circle',
      'progress': 'pi pi-spin pi-spinner',
      'done': 'pi pi-check-circle'
    };
    return icons[status] || 'pi pi-circle';
  }

  getCategoriaIcon(categoria: string): string {
    const icons: { [key: string]: string } = {
      'Hardware': 'pi pi-desktop',
      'Software': 'pi pi-code',
      'Rede': 'pi pi-wifi',
      'E-mail': 'pi pi-envelope',
      'Telefonia': 'pi pi-phone'
    };
    return icons[categoria] || 'pi pi-tag';
  }
}
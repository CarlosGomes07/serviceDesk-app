import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TicketsService, Ticket } from '../../services/tickets.service';

import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

 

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


  constructor(private ticketsService: TicketsService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.loading = true;
    this.ticketsService.getTickets().subscribe({
      next: (data) => {
        this.tickets = data;
        this.ticketsFiltrados = [...this.tickets];
        this.loading = false;
      },
      error: () => {
        this.tickets = [];
        this.ticketsFiltrados = [];
        this.loading = false;
      }
    });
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

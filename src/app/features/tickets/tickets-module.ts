import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TicketListComponent } from './pages/ticket-list/ticket-list';
import { NewTicketComponent } from './pages/new-ticket/new-ticket';

const routes: Routes = [
  {
    path: '',
    component: TicketListComponent
  },
  {
    path: 'new',
    component: NewTicketComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    TicketListComponent,
    NewTicketComponent
  ]
})
export class TicketsModule { }
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'/tickets',
        pathMatch:'full'
    },
    {
        path:'tickets',
        loadChildren: () => import('./features/tickets/tickets-module').then(m => m.TicketsModule)
    },
    {
        path:'new-ticket',
        loadComponent: () => import('./features/tickets/pages/new-ticket/new-ticket').then(m => m.NewTicketComponent)
    },
    {
        path:'**',
        redirectTo:'/tickets'
    }
];

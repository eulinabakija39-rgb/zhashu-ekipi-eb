import { Routes } from '@angular/router';

export const EVENTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./event-list/event-list.component').then((m) => m.EventListComponent),
  },
  {
    path: 'shto',
    data: { title: 'Krijo event' },
    loadComponent: () => import('./event-form/event-form.component').then((m) => m.EventFormComponent),
  },
  {
    path: ':id/ndrysho',
    data: { title: 'Ndrysho eventin' },
    loadComponent: () => import('./event-form/event-form.component').then((m) => m.EventFormComponent),
  },
  {
    path: ':id',
    data: { title: 'Detajet e eventit' },
    loadComponent: () => import('./event-detail/event-detail.component').then((m) => m.EventDetailComponent),
  },
];

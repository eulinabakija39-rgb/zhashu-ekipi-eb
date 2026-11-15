import { Routes } from '@angular/router';

export const EVENT_ROUTES: Routes = [
{
path: '',
loadComponent: () =>
import('./event-list/event-list.component').then((m) => m.EventListComponent),
},
{
path: 'shto',
loadComponent: () =>
import('./event-form/event-form.component').then((m) => m.EventFormComponent),
},
];

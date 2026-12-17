import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'login',
    data: { title: 'Kyçu' },
    loadComponent: () => import('./features/auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'home',
    data: { title: 'Zbulo eventet' },
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'events',
    data: { title: 'Menaxho eventet' },
    loadChildren: () => import('./features/events/events.routes').then((m) => m.EVENTS_ROUTES),
  },
  {
    path: 'registrations',
    data: { title: 'Regjistrimet' },
    loadChildren: () =>
      import('./features/registrations/registrations.routes').then((m) => m.REGISTRATIONS_ROUTES),
  },
  {
    path: 'users',
    data: { title: 'Pjesëmarrësit' },
    loadChildren: () => import('./features/users/users.routes').then((m) => m.USERS_ROUTES),
  },
  {
    path: '**',
    data: { title: 'Faqja nuk u gjet' },
    loadComponent: () =>
      import('./shared/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
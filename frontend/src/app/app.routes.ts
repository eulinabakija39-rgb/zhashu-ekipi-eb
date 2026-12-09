import { Routes } from '@angular/router';

/**
 * Routes kryesore.
 * Çdo feature ngarkohet me LAZY LOADING:
 *  - loadComponent -> ngarkon një komponent të vetëm
 *  - loadChildren  -> ngarkon një skedar me routes të feature-it
 * `data.title` përdoret nga breadcrumb-i në topbar.
 */
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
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

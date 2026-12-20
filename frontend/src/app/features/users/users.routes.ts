import { Routes } from '@angular/router';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./participants.component').then((m) => m.ParticipantsComponent),
  },
  {
    path: 'lista',
    loadComponent: () => import('./user-list/user-list.component').then((m) => m.UserListComponent),
  },
  {
    path: 'shto',
    data: { title: 'Shto përdorues' },
    loadComponent: () => import('./user-form/user-form.component').then((m) => m.UserFormComponent),
  },
  {
    path: ':id',
    data: { title: 'Profili' },
    loadComponent: () => import('./user-detail/user-detail.component').then((m) => m.UserDetailComponent),
  },
];
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('@test2/feature').then((c) => c.Home),
  },
];

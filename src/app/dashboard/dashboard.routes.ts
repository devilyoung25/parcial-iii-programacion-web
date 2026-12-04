import { Route } from '@angular/router';

export const DASHBOARD_ROUTE: Route[] = [
  { path: '', redirectTo: 'main', pathMatch: 'full' },
  {
    path: 'main',
    loadComponent: () => import('./main/main.component').then(m => m.MainComponent),
  },
];

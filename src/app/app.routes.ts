import { inject } from '@angular/core';
import { Route } from '@angular/router';
import { MainLayoutComponent } from './layout/app-layout/main-layout/main-layout.component';
import { AuthGuard } from '@core/guard/auth.guard';

export const APP_ROUTE: Route[] = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    canActivateChild: [() => inject(AuthGuard).canActivate()],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard/main' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTE),
      },
      {
        path: 'page',
        loadChildren: () =>
          import('./pages/pages.routes').then(
            (m) => m.PAGES_ROUTE
          ),
      },
    ],
  },
  {
    path: 'authentication',
    loadChildren: () =>
      import('./authentication/auth.routes').then((m) => m.AUTH_ROUTE),
  },
  { path: '**', redirectTo: 'page/projects' },
];

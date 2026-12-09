import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./features/services-overview/services-overview.component').then(
        (m) => m.ServicesOverviewComponent
      ),
  },
  {
    path: 'services/:slug',
    loadComponent: () =>
      import('./features/service-detail/service-detail.component').then(
        (m) => m.ServiceDetailComponent
      ),
  },
  {
    path: 'service',
    redirectTo: 'services',
    pathMatch: 'full',
  },
  {
    path: 'service/:slug',
    redirectTo: 'services/:slug',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: '',
  },
];

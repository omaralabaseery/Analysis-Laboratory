import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./features/auth/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'clinic-management',
    loadComponent: () => import('./features/clinic-management/clinic-management.component').then(m => m.ClinicManagementComponent),
    canActivate: [authGuard]
  },
  {
    path: 'lab-management',
    loadComponent: () => import('./features/lab-management/lab-management.component').then(m => m.LabManagementComponent),
    canActivate: [authGuard]
  },
  {
    path: 'tracing',
    loadComponent: () => import('./features/tracing/tracing.component').then(m => m.TracingComponent),
    canActivate: [authGuard]
  },
  {
    path: 'account-management',
    loadComponent: () => import('./features/account-management/account-management.component').then(m => m.AccountManagementComponent),
    canActivate: [authGuard]
  },
  {
    path: 'dr-review',
    loadComponent: () => import('./features/dr-review/dr-review.component').then(m => m.DrReviewComponent),
    canActivate: [authGuard]
  },
  {
    path: 'notifications',
    loadComponent: () => import('./features/notifications/notifications.component').then(m => m.NotificationsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'settings',
    loadComponent: () => import('./features/settings/settings.component').then(m => m.SettingsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./core/layout/dashboard-shell/dashboard-shell.component').then(m => m.DashboardShellComponent),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'account-management',
        loadComponent: () => import('./features/account-management/account-management.component').then(m => m.AccountManagementComponent)
      },
      {
        path: 'accounting',
        loadComponent: () => import('./features/accounting/accounting.component').then(m => m.AccountingComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./features/reports/reports.component').then(m => m.ReportsComponent)
      },
      {
        path: 'inventory',
        loadComponent: () => import('./features/inventory/inventory.component').then(m => m.InventoryComponent)
      },
      {
        path: 'lab-management',
        loadComponent: () => import('./features/lab-management/lab-management.component').then(m => m.LabManagementComponent)
      },
      {
        path: 'clinic-management',
        loadComponent: () => import('./features/clinic-management/clinic-management.component').then(m => m.ClinicManagementComponent)
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/settings/settings.component').then(m => m.SettingsComponent)
      },
      {
        path: 'dr-review',
        loadComponent: () => import('./features/dr-review/dr-review.component').then(m => m.DrReviewComponent)
      },
      {
        path: 'tracing',
        loadComponent: () => import('./features/tracing/tracing.component').then(m => m.TracingComponent)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./features/notifications/notifications.component').then(m => m.NotificationsComponent)
      }
    ]
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

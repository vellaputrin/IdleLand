
import type { Routes } from '@angular/router';

import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./forgot-password/forgot-password.page').then((m) => m.ForgotPasswordPage),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'peta-lahan',
    canActivate: [authGuard],
    loadComponent: () => import('./peta-lahan/peta-lahan.page').then((m) => m.PetaLahanPage),
  },
  {
    path: 'data-lahan',
    canActivate: [authGuard],
    loadComponent: () => import('./data-lahan/data-lahan.page').then((m) => m.DataLahanPage),
  },
  {
    path: 'tambah-lahan',
    canActivate: [authGuard],
    loadComponent: () => import('./tambah-lahan/tambah-lahan.page').then((m) => m.TambahLahanPage),
  },
  {
    path: 'edit-lahan/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./tambah-lahan/tambah-lahan.page').then((m) => m.TambahLahanPage),
  },
  {
    path: 'detail-lahan/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./detail-lahan/detail-lahan.page').then((m) => m.DetailLahanPage),
  },
  {
    path: 'analisis-potensi',
    canActivate: [authGuard],
    loadComponent: () => import('./analisis-potensi/analisis-potensi.page').then((m) => m.AnalisisPotensiPage),
  },
  {
    path: 'parameter-analisis/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./parameter-analisis/parameter-analisis.page').then((m) => m.ParameterAnalisisPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

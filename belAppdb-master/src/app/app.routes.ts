import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login',    loadComponent: () => import('./login/login.page').then(m => m.LoginPage) },
  { path: 'register', loadComponent: () => import('./register/register.page').then(m => m.RegisterPage) },

  {
    path: 'menu',
    canActivate: [authGuard],
    loadComponent: () => import('./menu/menu.page').then(m => m.MenuPage),
    children: [
      { path: 'scan',                    loadComponent: () => import('./pages/scan/scan.page').then(m => m.ScanPage) },
      { path: 'graficas',                loadComponent: () => import('./pages/graficas/graficas.page').then(m => m.GraficasPage) },
      { path: 'historial-temperatura',   loadComponent: () => import('./pages/historial-temperatura/historial-temperatura.page').then(m => m.HistorialTemperaturaPage) },
      { path: 'historial-humedad',       loadComponent: () => import('./pages/historial-humedad/historial-humedad.page').then(m => m.HistorialHumedadPage) },
      { path: 'estadisticas-temperatura',loadComponent: () => import('./pages/estadisticas-temperatura/estadisticas-temperatura.page').then(m => m.EstadisticasTemperaturaPage) },
      { path: 'estadisticas-humedad',    loadComponent: () => import('./pages/estadisticas-humedad/estadisticas-humedad.page').then(m => m.EstadisticasHumedadPage) },
      { path: '', redirectTo: 'scan', pathMatch: 'full' }
    ]
  }
];
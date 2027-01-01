import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/auth.guard';
export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent) },
  { path: 'dashboard', canActivate: [authGuard], loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'tasks', canActivate: [authGuard], loadComponent: () => import('./features/tasks/tasks.component').then(m => m.TasksComponent) },
  { path: 'chat', canActivate: [authGuard], loadComponent: () => import('./features/chat/chat.component').then(m => m.ChatComponent) },
  { path: 'admin/users', canActivate: [authGuard, adminGuard], loadComponent: () => import('./features/dashboard/users.component').then(m => m.UsersComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' }
];

import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';

import { SignupComponent } from './signup/signup';

import { DashboardComponent } from './dashboard/dashboard';

import { ErrorComponent } from './error/error';

import { authGuard } from './auth.guard';

export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'signup',
    component: SignupComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'error',
    component: ErrorComponent
  },

  {
    path: '**',
    component: ErrorComponent
  }
];
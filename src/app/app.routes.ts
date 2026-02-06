import { Routes } from '@angular/router';
import { HomeComponent } from '../app/app/home/home';
import { SignupComponent } from './app/signup/signup';
import { SigninComponent } from './app/signin/signin';
import { AuthComponent } from './app/login/login';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'signup',
    component: SignupComponent
  },
  {
    path: 'signin',
    component: SigninComponent
  },
  {
    path: 'login',
    component: AuthComponent
  },
  {
    path: '**',
    component: HomeComponent
  }
];

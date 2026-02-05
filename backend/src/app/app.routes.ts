import { Routes } from '@angular/router';
import { HomeComponent } from '../app/app/home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: '**',
    component: HomeComponent
  }
];
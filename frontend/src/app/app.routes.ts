import { Routes } from '@angular/router';
import { Home } from './home';
import { Cafe } from './cafe';
import { Salon } from './salon';

export const routes: Routes = [
  { path: '', component: Home, title: 'Cyrulik Śląski' },
  { path: 'kafeteria', component: Cafe, title: 'Kafeteria | Cyrulik Śląski' },
  { path: 'fryzjerstwo', component: Salon, title: 'Fryzjerstwo | Cyrulik Śląski' },
  { path: '**', redirectTo: '' },
];

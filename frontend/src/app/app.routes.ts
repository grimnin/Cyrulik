import { Routes } from '@angular/router';
import { Home } from './home';
import { Cafe } from './cafe';
import { Salon } from './salon';
import { About } from './about';
import { Events } from './events';
import { Reviews } from './reviews';

export const routes: Routes = [
  { path: '', component: Home, title: 'Cyrulik Śląski' },
  { path: 'kafeteria/karta-sezonowa', component: Cafe, data: { seasonal: true }, title: 'Karta sezonowa | Cyrulik Śląski' },
  { path: 'kafeteria', component: Cafe, title: 'Kafeteria | Cyrulik Śląski' },
  { path: 'fryzjerstwo', component: Salon, title: 'Fryzjerstwo | Cyrulik Śląski' },
  { path: 'o-nas', component: About, title: 'O nas | Cyrulik Śląski' },
  { path: 'wydarzenia-specjalne', component: Events, title: 'Wydarzenia specjalne | Cyrulik Śląski' },
  { path: 'opinie', component: Reviews, title: 'Opinie | Cyrulik Śląski' },
  { path: '**', redirectTo: '' },
];

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Library } from './library/library';
import { Cotd } from './cotd/cotd';
import { About } from './about/about';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'library', component: Library },
  { path: 'cotd', component: Cotd },
  { path: 'about', component: About },
];

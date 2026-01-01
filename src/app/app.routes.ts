import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutPage } from './pages/about-page/about-page';
import { Error404Page } from './pages/error-404-page/error-404-page';

export const routes: Routes = [
    { path: '', component: Home }, // Default route
  { path: 'about', component: AboutPage },
  { path: 'home', component: Home },
  { path: 'not-found', component: Error404Page},
  { path: '**', redirectTo: 'not-found' }         // Wildcard/404 fallback
];

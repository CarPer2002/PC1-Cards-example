/**
 * summary: Application routes.
 * author: Jhordi Carranza
 */
import { Routes } from '@angular/router';
import { AllJokesComponent } from './chuck-norris-app/presentation/components/all-jokes/all-jokes.component';

export const APP_ROUTES: Routes = [
  { path: '', component: AllJokesComponent, pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];

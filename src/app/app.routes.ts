import { Routes } from '@angular/router';
import { authRoutes } from './auth/auth.routes';

export const routes: Routes = [
    {
        path: 'auth',
        children: authRoutes,
    },
    {
        path: 'country',
        loadChildren: () => import('./country/country.routes'),
    },
    {
        path: 'reactive',
        loadChildren: () => import('./reactive/reactive.routes'),
    },
    {
        path: '**',
        redirectTo: 'reactive',
    },
];

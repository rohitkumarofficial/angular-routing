import { Routes } from '@angular/router';
import { Home } from './home/home';
import { UserProfile } from './user-profile/user-profile';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'admin',
        loadComponent: () => import('./admin/admin').then(m => m.Admin),
        loadChildren: () => import('./admin/admin.routes').then(r => r.adminRoutes)
    },
    {
        path: 'user/:id',
        component: UserProfile
    },
    {
        path: '**',
        component: NotFound
    }
];

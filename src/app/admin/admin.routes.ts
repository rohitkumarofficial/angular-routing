import { Route } from "@angular/router";
import { Users } from "./users/users";

export const adminRoutes: Route[] = [{
    path: 'users',
    component: Users
}, {
    path: 'roles',
    loadComponent: () => import('./role-page/role-page').then(m => m.RolePage)
}]
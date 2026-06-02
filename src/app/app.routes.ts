import { Routes } from '@angular/router';
import { RegisterComponent } from './component/register/register.component';
export const routes: Routes = [
    {path:'login', loadComponent: () => import('./component/login/login.component').then(m => m.LoginComponent)},
    {path: 'register', component: RegisterComponent}
];

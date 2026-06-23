import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Signin } from './pages/auth/signin/signin';
import { Signup } from './pages/auth/signup/signup';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'about',
        component: About
    },
    {
        path: 'auth/signin',
        component: Signin
    },
    {
        path: 'auth/signup',
        component: Signup
    },
];

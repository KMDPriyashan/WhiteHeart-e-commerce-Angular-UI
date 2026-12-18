import { Routes } from '@angular/router';
import { Home } from './components/page/home/home';
import { About } from './components/page/about/about';
import { Contact } from './components/page/contact/contact';
import { Product } from './components/page/product/product';
import { Setting } from './components/page/setting/setting';
import { Login } from './components/page/authenticate/login/login';

export const routes: Routes = [
    {
        path: "home",
        component: Home
    },
    {
        path: "about",
        component: About
    },
    {
        path: "contact",
        component: Contact
    },
    {
        path:"product",
        component: Product
    },
    {
        path: "settings",
        component: Setting
    },
    {
        path: "sign-out",
        component: Login
    }
];

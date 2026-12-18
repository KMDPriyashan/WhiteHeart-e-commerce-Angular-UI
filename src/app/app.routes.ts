import { Routes } from '@angular/router';
import { Home } from './components/page/home/home';
import { About } from './components/page/about/about';
import { Contact } from './components/page/contact/contact';
import { Product } from './components/page/product/product';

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
    }
];

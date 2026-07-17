import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Inicio } from './paginas/inicio/inicio';
import { Pasteles } from './paginas/pasteles/pasteles';
import { Postres } from './paginas/postres/postres';
import { Bocaditos } from './paginas/bocaditos/bocaditos';
import { IniciarSesion } from './paginas/iniciar-sesion/iniciar-sesion';
import { Registro } from './paginas/registro/registro';
import { Carrito } from './paginas/carrito/carrito';
import { Dashboard } from './paginas/dashboard/dashboard';

export const routes: Routes = [
    {
        path: '',
        component:Layout,
        children: [
            {path: 'inicio', component: Inicio},
            {path: 'pasteles', component: Pasteles},
            {path: 'postres', component: Postres},
            {path:'bocaditos', component: Bocaditos},
            {path: 'iniciar-sesion', component: IniciarSesion},
            {path: 'registro', component: Registro},
            {path: 'carrito', component: Carrito},
            {path: 'dashboard', component: Dashboard},
            {path: '', redirectTo: 'inicio', pathMatch: 'full'}
        ]
    }
];

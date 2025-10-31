import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { ListaPrestamosComponent } from './views/lista-prestamos/lista-prestamos.component';

export const routes: Routes = [
    {
        path: 'app',
        component: MainLayoutComponent,
        children: [ 
            {
                path: 'lista-prestamos',
                component: ListaPrestamosComponent
            }
        ]
    },
    {
        path: '**',
        redirectTo: 'app/home'
    }
];

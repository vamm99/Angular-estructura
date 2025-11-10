import { Routes } from '@angular/router';
import { Administrador } from './administrador/administrador';
import { Producto } from './administrador/producto/producto';
import { Inicio } from './inicio/inicio';
import { Categoria } from './administrador/categoria/categoria';
import { Codigo } from './administrador/codigo/codigo';
import { Inventario } from './administrador/inventario/inventario';
import { Plato } from './administrador/plato/plato';
import { Proveedor } from './administrador/proveedor/proveedor';
import { NoEncontro } from './administrador/no-encontro/no-encontro';
import { Detalle } from './administrador/producto/detalle/detalle';
import { DetallePlato } from './administrador/plato/detalle-plato/detalle-plato';

export const routes: Routes = [
    {
        path: '',
        component: Inicio
    },
    {
        path: 'administrador',
        component: Administrador,
        children: [
            {
                path: 'productos',
                component: Producto
            },
            {
                path: 'productos/detalle/:id',
                component: Detalle
            },
            {
                path: 'categorias',
                component: Categoria
            },
            {
                path: 'codigos',
                component: Codigo
            },
            {
                path: 'inventario',
                component: Inventario
            },
            {
                path: 'platos',
                component: Plato
            },
            {
                path: 'platos/detalle/:id',
                component: DetallePlato
            },
            {
                path: 'proveedores',
                component: Proveedor
            }
        ]
    },
    {
        path: '**',
        component: NoEncontro
    }
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Catalogo',
    },
    children: [
      {
        path: '',
        loadComponent: () => import('./product-index/product-index.component').then(m => m.ProductIndexComponent),
        data: {
          title: 'Acerca de'
        }
      },
      {
        path: 'details',
        loadComponent: () => import('./product-show/product-show.component').then(m => m.ProductShowComponent),
        data: {
          title: 'Contactenos'
        }
      },
      {
        path: 'cart',
        loadComponent: () => import('./cart/cart.component').then(m => m.CartComponent),
        data: {
          title: 'Contactenos'
        }
      },
    ]
  },
];



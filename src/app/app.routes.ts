import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  {
    path: '',
    loadComponent: () => import('./layout/default-layout/default-layout.component').then(m => m.DefaultLayoutComponent),
    data: {
      title: 'Home'
    },
    
    children: [
      {
        path: 'home',
        loadComponent: () => import('./views/home/home.component').then((m) => m.HomeComponent)
      },
    //   {
    //     path: 'catalogo',
    //     loadChildren: () => import('./views/dashboard/routes').then((m) => m.routes)
    //   },
      {
        path: 'catalog',
        loadChildren: () => import('./views/catalog/routes.catalog').then((m) => m.routes)
      },
      {
        path: 'pages',
        loadChildren: () => import('./views/pages/routes.page').then((m) => m.routes)
      },
    ]
  },
  {
    path: '404',
    loadComponent: () => import('./views/pages/page-not-found/page-not-found.component').then(m => m.PageNotFoundComponent),
    data: {
      title: 'Page 404'
    }
  },

  { path: '**', redirectTo: '404' }
];




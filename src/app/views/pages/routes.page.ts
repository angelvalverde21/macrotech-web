import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Pages',
    },
    children: [
      {
        path: 'about',
        loadComponent: () => import('./about-page/about-page.component').then(m => m.AboutPageComponent),
        data: {
          title: 'Acerca de'
        }
      },
      {
        path: 'contactus',
        loadComponent: () => import('./contactus-page/contactus-page.component').then(m => m.ContactusPageComponent),
        data: {
          title: 'Contactenos'
        }
      },
    ]
  },
];




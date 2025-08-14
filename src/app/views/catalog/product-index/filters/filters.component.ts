import { Component } from '@angular/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-filters',
  imports: [NgbDropdownModule],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.css',
})
export class FiltersComponent {
  brands = [
    { id: 1, name: 'MSI', slug: 'msi' },
    { id: 2, name: 'ASUS', slug: 'asus' },
  ];

  categories = [
    { id: 1, name: 'Laptops', slug: 'laptops' },
    { id: 2, name: 'Componentes', slug: 'componentes' },
  ];
}

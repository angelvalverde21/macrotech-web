import { Component } from '@angular/core';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { FormsModule } from '@angular/forms';
import { NgTemplateOutlet } from '@angular/common';
import { NgbDropdown } from '@ng-bootstrap/ng-bootstrap';
import { FiltersComponent } from "./filters/filters.component";

@Component({
  selector: 'app-product-index',
  imports: [ProductCardComponent, FormsModule, NgTemplateOutlet, NgbDropdown, FiltersComponent],
  templateUrl: './product-index.component.html',
  styleUrl: './product-index.component.css',
})
export class ProductIndexComponent {

  brand!: { id: number; name: string; slug: string };
  category!: { id: number; name: string; slug: string };

  products = [
    {
      id: 1,
      name: 'Mouse Gamer RGB',
      description: 'Mouse óptico con iluminación RGB y 6 botones programables.',
      price: 89.99,
      image: 'https://placehold.co/400x400?text=Mouse+Gamer',
      brand: { id: 1, name: 'Logitech', slug: 'logitech' },
      category: { id: 1, name: 'Periféricos', slug: 'perifericos' },
    },
    {
      id: 2,
      name: 'Teclado Mecánico',
      description: 'Teclado mecánico retroiluminado, switches rojos.',
      price: 129.99,
      image: 'https://placehold.co/400x400?text=Teclado+Mecánico',
      brand: { id: 2, name: 'HyperX', slug: 'hyperx' },
      category: { id: 1, name: 'Periféricos', slug: 'perifericos' },
    },
    {
      id: 3,
      name: 'Monitor 27" 144Hz',
      description: 'Monitor gamer 27 pulgadas, 144Hz, 1ms de respuesta.',
      price: 349.99,
      image: 'https://placehold.co/400x400?text=Monitor+27',
      brand: { id: 3, name: 'Samsung', slug: 'samsung' },
      category: { id: 2, name: 'Monitores', slug: 'monitores' },
    },
    {
      id: 4,
      name: 'Auriculares Inalámbricos',
      description: 'Sonido envolvente 7.1, batería de 20 horas.',
      price: 159.99,
      image: 'https://placehold.co/400x400?text=Auriculares',
      brand: { id: 4, name: 'SteelSeries', slug: 'steelseries' },
      category: { id: 3, name: 'Audio', slug: 'audio' },
    },
    {
      id: 5,
      name: 'Silla Gamer',
      description: 'Ergonómica, reclinable, con soporte lumbar.',
      price: 229.99,
      image: 'https://placehold.co/400x400?text=Silla+Gamer',
      brand: { id: 5, name: 'DXRacer', slug: 'dxracer' },
      category: { id: 4, name: 'Muebles Gamer', slug: 'muebles-gamer' },
    },
    {
      id: 6,
      name: 'Webcam Full HD',
      description: 'Resolución 1080p, micrófono integrado.',
      price: 69.99,
      image: 'https://placehold.co/400x400?text=Webcam+Full+HD',
      brand: { id: 6, name: 'Logitech', slug: 'logitech' },
      category: { id: 5, name: 'Cámaras', slug: 'camaras' },
    },
    {
      id: 7,
      name: 'Tarjeta Gráfica RTX 4070',
      description: '8GB GDDR6X, ray tracing y DLSS 3.',
      price: 699.99,
      image: 'https://placehold.co/400x400?text=RTX+4070',
      brand: { id: 7, name: 'NVIDIA', slug: 'nvidia' },
      category: { id: 6, name: 'Tarjetas Gráficas', slug: 'tarjetas-graficas' },
    },
    {
      id: 8,
      name: 'Fuente de Poder 750W',
      description: 'Certificación 80 Plus Gold, modular.',
      price: 129.99,
      image: 'https://placehold.co/400x400?text=Fuente+750W',
      brand: { id: 8, name: 'Corsair', slug: 'corsair' },
      category: { id: 7, name: 'Fuentes de Poder', slug: 'fuentes-de-poder' },
    },
    {
      id: 9,
      name: 'SSD NVMe 1TB',
      description: 'Velocidad de lectura hasta 3500 MB/s.',
      price: 119.99,
      image: 'https://placehold.co/400x400?text=SSD+1TB',
      brand: { id: 9, name: 'Samsung', slug: 'samsung' },
      category: { id: 8, name: 'Almacenamiento', slug: 'almacenamiento' },
    },
    {
      id: 10,
      name: 'Refrigeración Líquida',
      description: 'Sistema AIO de 240mm con RGB.',
      price: 149.99,
      image: 'https://placehold.co/400x400?text=Refrigeración+Líquida',
      brand: { id: 10, name: 'NZXT', slug: 'nzxt' },
      category: { id: 9, name: 'Refrigeración', slug: 'refrigeracion' },
    },
    {
      id: 11,
      name: 'Gabinete ATX Gamer',
      description: 'Panel lateral de vidrio templado, RGB frontal.',
      price: 99.99,
      image: 'https://placehold.co/400x400?text=Gabinete+ATX',
      brand: { id: 8, name: 'Corsair', slug: 'corsair' },
      category: { id: 10, name: 'Gabinetes', slug: 'gabinetes' },
    },
    {
      id: 12,
      name: 'Memoria RAM 16GB DDR4',
      description: '3200MHz con disipador de calor.',
      price: 89.99,
      image: 'https://placehold.co/400x400?text=RAM+16GB',
      brand: { id: 11, name: 'Kingston', slug: 'kingston' },
      category: { id: 11, name: 'Memorias RAM', slug: 'memorias-ram' },
    },
  ];

  brands = [
    { id: 1, name: 'MSI', slug: 'msi' },
    { id: 2, name: 'ASUS', slug: 'asus' },
  ];

  categories = [
    { id: 1, name: 'Laptops', slug: 'laptops' },
    { id: 2, name: 'Componentes', slug: 'componentes' },
  ];

  selectedBrands: number[] = [];
  selectedCategories: number[] = [];
  priceMin: number | null = null;
  priceMax: number | null = null;

  filteredProducts = [...this.products];

  toggleBrand(brandId: number) {
    if (this.selectedBrands.includes(brandId)) {
      this.selectedBrands = this.selectedBrands.filter(id => id !== brandId);
    } else {
      this.selectedBrands.push(brandId);
    }
    this.applyFilters();
  }

  toggleCategory(categoryId: number) {
    if (this.selectedCategories.includes(categoryId)) {
      this.selectedCategories = this.selectedCategories.filter(id => id !== categoryId);
    } else {
      this.selectedCategories.push(categoryId);
    }
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter((p) => {
      const matchBrand = this.selectedBrands.length
        ? this.selectedBrands.includes(p.brand.id)
        : true;
      const matchCategory = this.selectedCategories.length
        ? this.selectedCategories.includes(p.category.id)
        : true;
      const matchPriceMin = this.priceMin !== null ? p.price >= this.priceMin : true;
      const matchPriceMax = this.priceMax !== null ? p.price <= this.priceMax : true;

      return matchBrand && matchCategory && matchPriceMin && matchPriceMax;
    });
  }

}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';



@Component({
  selector: 'app-product-show',
  imports: [CommonModule,FontAwesomeModule],
  templateUrl: './product-show.component.html',
  styleUrl: './product-show.component.css',
})
export class ProductShowComponent {
  productId!: string;
  product: any = {
    mainImage: 'https://placehold.co/600x600',
    images: [
      'https://placehold.co/100x100',
      'https://placehold.co/100x100',
      'https://placehold.co/100x100',
      'https://placehold.co/100x100',
    ],
    title: 'Laptop Core Ultra 7 155H MSI Pulse 17"',
    price: 1499.99,
    category: 'Electrónica',
    brand: 'MSI',
    model: 'Pulse 17 2025',
    description:
      'Laptop potente para gaming y trabajo profesional, con pantalla de 17", 16GB RAM, 1TB SSD y tarjeta gráfica RTX 4070.',
    condition: 'Nuevo',
    shipping: 'Envío gratuito 24-48h',
  };

  faWhatsapp = faWhatsapp;

  constructor(private route: ActivatedRoute) {}

  get whatsappUrl(): string {
    const phone = '51916481024'; // tu número de WhatsApp
    const message = encodeURIComponent(
      `Hola, quiero comprar el producto: ${this.product.title}`
    );
    return `https://wa.me/${phone}?text=${message}`;
  }

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('product_id') || '';
    // Aquí puedes cargar el producto real usando un servicio
  }

  changeMainImage(img: string) {
    this.product.mainImage = img;
  }
}

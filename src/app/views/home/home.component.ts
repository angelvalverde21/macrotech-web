import { Component } from '@angular/core';
import { CarouselComponent } from "../../components/carousel/carousel.component";
import { ProductCardComponent } from "../shared/product-card/product-card.component";
@Component({
  selector: 'app-home',
  imports: [CarouselComponent, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  products = [
  {
    id: 1,
    name: 'Mouse Gamer RGB',
    description: 'Mouse óptico con iluminación RGB y 6 botones programables.',
    price: 89.99,
    image: 'https://placehold.co/400x400?text=Mouse+Gamer'
  },
  {
    id: 2,
    name: 'Teclado Mecánico',
    description: 'Teclado mecánico retroiluminado, switches rojos.',
    price: 129.99,
    image: 'https://placehold.co/400x400?text=Teclado+Mecánico'
  },
  {
    id: 3,
    name: 'Monitor 27" 144Hz',
    description: 'Monitor gamer 27 pulgadas, 144Hz, 1ms de respuesta.',
    price: 349.99,
    image: 'https://placehold.co/400x400?text=Monitor+27'
  },
  {
    id: 4,
    name: 'Auriculares Inalámbricos',
    description: 'Sonido envolvente 7.1, batería de 20 horas.',
    price: 159.99,
    image: 'https://placehold.co/400x400?text=Auriculares'
  },
  {
    id: 5,
    name: 'Silla Gamer',
    description: 'Ergonómica, reclinable, con soporte lumbar.',
    price: 229.99,
    image: 'https://placehold.co/400x400?text=Silla+Gamer'
  },
  {
    id: 6,
    name: 'Webcam Full HD',
    description: 'Resolución 1080p, micrófono integrado.',
    price: 69.99,
    image: 'https://placehold.co/400x400?text=Webcam+Full+HD'
  },
  {
    id: 7,
    name: 'Tarjeta Gráfica RTX 4070',
    description: '8GB GDDR6X, ray tracing y DLSS 3.',
    price: 699.99,
    image: 'https://placehold.co/400x400?text=RTX+4070'
  },
  {
    id: 8,
    name: 'Fuente de Poder 750W',
    description: 'Certificación 80 Plus Gold, modular.',
    price: 129.99,
    image: 'https://placehold.co/400x400?text=Fuente+750W'
  },
  {
    id: 9,
    name: 'SSD NVMe 1TB',
    description: 'Velocidad de lectura hasta 3500 MB/s.',
    price: 119.99,
    image: 'https://placehold.co/400x400?text=SSD+1TB'
  },
  {
    id: 10,
    name: 'Refrigeración Líquida',
    description: 'Sistema AIO de 240mm con RGB.',
    price: 149.99,
    image: 'https://placehold.co/400x400?text=Refrigeración+Líquida'
  },
  {
    id: 11,
    name: 'Gabinete ATX Gamer',
    description: 'Panel lateral de vidrio templado, RGB frontal.',
    price: 99.99,
    image: 'https://placehold.co/400x400?text=Gabinete+ATX'
  },
  {
    id: 12,
    name: 'Memoria RAM 16GB DDR4',
    description: '3200MHz con disipador de calor.',
    price: 89.99,
    image: 'https://placehold.co/400x400?text=RAM+16GB'
  }
];


}

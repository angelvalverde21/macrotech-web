import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { LazyImgDirective } from '../../../directives/lazy-img/lazy-img.directive';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, LazyImgDirective, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {

  @Input() product: any; 
  

}

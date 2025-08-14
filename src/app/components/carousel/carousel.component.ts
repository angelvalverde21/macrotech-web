import { Component } from '@angular/core';
import { NgbCarouselConfig, NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { LazyImgDirective } from '../../directives/lazy-img/lazy-img.directive';

@Component({
  selector: 'app-carousel',
  imports: [NgbCarouselModule, LazyImgDirective],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css',
  providers: [NgbCarouselConfig]
})
export class CarouselComponent {

  	images = [700, 533, 807, 124].map((n) => `https://picsum.photos/id/${n}/900/500`);

	constructor(config: NgbCarouselConfig) {
		// customize default values of carousels used by this component tree
		config.interval = 10000;
		config.wrap = false;
		config.keyboard = false;
		config.pauseOnHover = false;
	}

}

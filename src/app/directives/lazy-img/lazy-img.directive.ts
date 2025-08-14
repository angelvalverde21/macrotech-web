import { Directive, ElementRef, Input, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[lazyImg]',
})
export class LazyImgDirective implements OnInit {

  @Input('lazyImg') src!: string;

  constructor(private el: ElementRef<HTMLImageElement>,
              @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && 'IntersectionObserver' in window) {
      const imgElement = this.el.nativeElement;

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            imgElement.src = this.src;
            observer.unobserve(imgElement);
          }
        });
      });

      observer.observe(imgElement);
    } else {
      // Fallback para SSR: carga la imagen directamente
      this.el.nativeElement.src = this.src;
    }
  }
}

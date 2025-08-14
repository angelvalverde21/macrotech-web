import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[onlyUppercase]'
})
export class OnlyUppercaseDirective {

  constructor(private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const upper = value.toUpperCase();

    if (value !== upper) {
      const start = input.selectionStart || 0;
      const end = input.selectionEnd || 0;

      this.ngControl.control?.setValue(upper, { emitEvent: false });

      // Restaurar posición del cursor
      input.setSelectionRange(start, end);
    }
  }

}
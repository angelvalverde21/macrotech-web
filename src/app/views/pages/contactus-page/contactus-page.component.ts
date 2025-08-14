import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faPhone, faEnvelope, faClock, faPaperPlane } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-contactus-page',
  imports: [FontAwesomeModule, CommonModule],
  templateUrl: './contactus-page.component.html',
  styleUrl: './contactus-page.component.css',
})
export class ContactusPageComponent {
  faLocationDot = faLocationDot;
  faPhone = faPhone;
  faEnvelope = faEnvelope;
  faClock = faClock;
  faPaperPlane = faPaperPlane;
}

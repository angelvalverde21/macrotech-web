import { Component, OnInit } from '@angular/core';
import { LogoComponent } from "../../../components/logo/logo.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [LogoComponent, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{

  sections: any[] = []

  constructor() { 


  }
  ngOnInit(): void {

    this.sections = [
      {
        name: 'Inicio',
        link: ['/','home']
      },
      {
        name: 'Catalogo',
        link: ['/','catalog']
      },
      {
        name: 'Nosotros',
        link: ['/','pages','about']
      },
      {
        name: 'Contactenos',
        link: ['/','pages','contactus']
      }

    ];
  }


}

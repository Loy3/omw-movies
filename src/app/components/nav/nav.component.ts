import { Component, ElementRef } from '@angular/core';

@Component({
  selector: 'app-nav',
  imports: [],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {

  constructor(private elementRef: ElementRef<HTMLElement>) { }

  handleNav(type: any) {
    const menu: any = document.getElementById('routes');

    switch (type) {
      case "open":
        menu.style.display = "flex";
        break;
      case "close":
        menu.style.display = "none";
        break;
      default:
    }
  }
  
}

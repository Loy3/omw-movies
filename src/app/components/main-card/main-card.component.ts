import { Component, Input } from '@angular/core';

@Component({
  selector: 'main-card',
  imports: [],
  templateUrl: './main-card.component.html',
  styleUrl: './main-card.component.scss'
})
export class MainCardComponent {
@Input() movie: any;

onImageError(event: Event): void {
    // console.error('Image failed to load:', (event.target as HTMLImageElement).src);
    (event.target as HTMLImageElement).src = 'default-img.jpg'; // Replace with your placeholder image URL

  }
}

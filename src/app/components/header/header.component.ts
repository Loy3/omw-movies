import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() movie: any;

  genres: any[] = [];

  ngOnInit(): void {
    // console.log(this.movie, "mama");

    const genreString = this.movie.Genre;
    this.genres = genreString.split(', ');
  }
}

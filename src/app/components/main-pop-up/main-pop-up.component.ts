import { Component, Input } from '@angular/core';
import { MoviesService } from '../../service/movies.service';

@Component({
  selector: 'main-pop-up',
  imports: [],
  templateUrl: './main-pop-up.component.html',
  styleUrl: './main-pop-up.component.scss'
})
export class MainPopUpComponent {
  @Input() movie: any;
  @Input() movieStatus!: boolean;

  movieToDisplay: any;
  genres: any[] = [];

  constructor(private moviesService: MoviesService) {
  }

  ngOnInit(): void {
    if (this.movie) {
      this.moviesService.getAMovie(this.movie.Title).subscribe((data: any) => {
        this.movieToDisplay = data;
        console.log(data);

        const genreString = data.Genre;
        this.genres = genreString.split(', ');

      },
        (error: any) => {
          alert(error.message);
        }
      );
    }

  }

  handleClose() {
    this.movieStatus = false;
  }

}

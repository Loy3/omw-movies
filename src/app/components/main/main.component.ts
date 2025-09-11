import { Component, Input, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { MoviesService } from '../../service/movies.service';
import { MainCardComponent } from "../main-card/main-card.component";
import { MainPopUpComponent } from "../main-pop-up/main-pop-up.component";

@Component({
  selector: 'app-main',
  imports: [CommonModule, FormsModule, HttpClientModule, MainCardComponent, MainPopUpComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {
  @Input() movies: any[] = [];

  movieToDisplay: any;
  movieStatus: boolean = false;

  months: string[] = [
    "January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"
  ];

  genres: string[] = [
    "Action", "Adventure", "Animation", "Comedy", "Crime", "Documentary", "Drama", "Family", "Fantasy",
    "Film Noir", "History", "Horror", "Music", "Musical", "Mystery", "Romance", "Science Fiction", "Sports",
    "Thriller", "War", "Western"
  ]

  search: string = "";
  title: string = "Latest Movies";
  cancel: boolean = false;

  constructor(private moviesService: MoviesService) {
  }
  ngOnInit(): void {
  }

  handleSearch() {
    // console.log(this.search);
    this.moviesService.searchMovies(this.search).subscribe((data: any) => {

      if (data.length === 0) {
        this.title = "No results for: " + this.search;
        this.movies = [...data]
      } else {
        this.title = "Results for: " + this.search;
        this.movies = [...data];
        // console.log(data);

      }
      this.cancel = true;

    },
      (error: any) => {
        alert(error.message);
      }
    );
  }

  handleSearchCancel() {
    this.moviesService.getMovies().subscribe((data: any) => {
      this.movies = [...data.Search];
      this.cancel = false;
      this.title = "Latest Movies";
      this.search = "";
    },
      (error: any) => {
        alert(error.message);
      }
    );
  }

  handleViewMovie(mv: any) {
    this.movieToDisplay = mv;
    this.movieStatus = true;
  }

}

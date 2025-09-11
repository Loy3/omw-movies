import { Component } from '@angular/core';
import { MoviesService } from '../../service/movies.service';

import { HttpClientModule, HttpClient } from '@angular/common/http';

import { NavComponent } from '../nav/nav.component';
import { HeaderComponent } from '../header/header.component';
import { MainComponent } from "../main/main.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'landing-page',
  imports: [HttpClientModule, NavComponent, HeaderComponent, MainComponent, FooterComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {
  searchText: string = '';
  movies: any[] = [];
  // series: any[] = [];
  movie: any;

  constructor(private moviesService: MoviesService) {
  }

  ngOnInit(): void {
    this.moviesService.getMovies().subscribe((data: any) => {
      this.movies = [...data.Search];

      this.moviesService.getAMovie(data.Search[0].Title).subscribe((data: any) => {
        this.movie = data;
      },
        (error: any) => {
          alert(error.message);
        }
      );
    },
      (error: any) => {
        alert(error.message);
      }
    );

    // this.moviesService.getTVSeries().subscribe((data: any) => {
    //   // this.series = [...data.Search];
    //   console.log(data);

    // },
    //   (error: any) => {
    //     alert(error.message);
    //   }
    // );

  }
}

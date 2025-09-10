import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { throwError } from 'rxjs';

import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  url = "https://www.omdbapi.com/";

  constructor(private http: HttpClient) { }

  getMovies() {
    const endpoint = this.url + "?apikey=" + environment.API_KEY + "&s=movie&y=2025&type=movie"
    return this.http.get(endpoint).pipe(catchError(this.handleErrors));
  }

  getAMovies(movie: any) {
    const endpoint = this.url + "?apikey=" + environment.API_KEY + "&t=" + movie
    return this.http.get(endpoint).pipe(catchError(this.handleErrors));
  }

  // getTVSeries() {
  //   // http://www.omdbapi.com/?apikey=YOUR_API_KEY&s=TV&y=2024&type=series
  //   const endpoint = this.url + environment.API_KEY + "&s=TV&y=2025&type=series"
  //   return this.http.get(endpoint).pipe(catchError(this.handleErrors));
  // }

  // searchMovies(title: any) {
  //   // https://www.omdbapi.com/?s=Harry+Potter&apikey=YOUR_API_KEY
  //   const endpoint = this.url + "?s=" + title + "&apikey=" + environment.API_KEY
  //   return this.http.get(endpoint).pipe(catchError(this.handleErrors));
  // }

  searchMovies(title: any) {
    const endpoint = this.url + "?s=" + title + "&apikey=" + environment.API_KEY;

    return this.http.get<{ Response: string, Search?: any[] }>(endpoint).pipe(
      map(data => {
        if (data.Response === 'True' && data.Search) {
          return data.Search;
        } else {
         
          return [];
        }
      }),
      catchError(this.handleErrors)
    );
  }

  private handleErrors(error: HttpErrorResponse) {
    if (error.status === 0) {
      console.error("There is a issue with the client or network: ", error.error);
    } else {
      console.error("Server-Side error: ", error.error)
    }

    return throwError(() => new Error("Cannot retrieve movies from the server. Please try again!"))
  }
}

// single movie http://www.omdbapi.com/?apikey=<your_api_key>&t=<movie_title>
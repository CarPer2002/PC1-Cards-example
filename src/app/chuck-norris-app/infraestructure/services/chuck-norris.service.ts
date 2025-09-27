/**
 * summary: Infrastructure service that calls the external Chuck Norris API using HttpClient.
 * author: Jhordi Carranza
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { switchMap, map, catchError } from 'rxjs/operators';
import { Joke } from '../../domain/models/joke.model';

@Injectable({
  providedIn: 'root'
})
export class ChuckNorrisService {
  private baseUrl = 'https://api.chucknorris.io';

  constructor(private http: HttpClient) {}

  // Get categories list
  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/jokes/categories`)
      .pipe(catchError(err => { console.error(err); return of([]); }));
  }

  // Get random joke for a given category
  getRandomByCategory(category: string): Observable<Joke> {
    return this.http.get<Joke>(`${this.baseUrl}/jokes/random?category=${encodeURIComponent(category)}`)
      .pipe(catchError(err => {
        console.error('Error fetching joke for', category, err);
        return of({
          id: 'error',
          value: `Could not load joke for category ${category}`,
          categories: [category]
        } as Joke);
      }));
  }

  // Get one random joke per category
  getOneJokePerCategory(): Observable<Joke[]> {
    return this.getCategories().pipe(
      switchMap(categories => {
        if (!categories || categories.length === 0) return of([]);
        const calls = categories.map(cat => this.getRandomByCategory(cat));
        return forkJoin(calls);
      })
    );
  }
}

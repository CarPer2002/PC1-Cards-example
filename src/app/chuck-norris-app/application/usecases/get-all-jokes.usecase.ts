/**
 * summary: Application use case: orchestrates retrieval of one joke per category.
 * author: Jhordi Carranza
 */

import { Injectable } from '@angular/core';
import { ChuckNorrisService } from '../../infraestructure/services/chuck-norris.service';
import { Observable } from 'rxjs';
import { Joke } from '../../domain/models/joke.model';

@Injectable({
  providedIn: 'root'
})
export class GetAllJokesUsecase {
  constructor(private chuckService: ChuckNorrisService) {}

  execute(): Observable<Joke[]> {
    return this.chuckService.getOneJokePerCategory();
  }
}

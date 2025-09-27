/**
 * summary: Presentation component that displays "All jokes information" using Angular Material Cards.
 * author: Jhordi Carranza
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 para *ngIf y *ngFor
import { GetAllJokesUsecase } from '../../../application/usecases/get-all-jokes.usecase';
import { Joke } from '../../../domain/models/joke.model';

// Angular Material
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader, MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-all-jokes',
  standalone: true, // 👈 ahora sí es standalone
  templateUrl: './all-jokes.component.html',
  styleUrls: ['./all-jokes.component.css'],
  imports: [
    CommonModule, // 👈 habilita *ngIf, *ngFor
    MatGridList,
    MatGridTile,
    MatCard,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
    MatCardContent,
    MatCardActions,
    MatCardImage,
    MatButton
  ]
})
export class AllJokesComponent implements OnInit {
  title = 'All jokes information';
  jokes: Joke[] = [];
  loading = true;
  error?: string;

  constructor(private getAllJokes: GetAllJokesUsecase) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.getAllJokes.execute().subscribe({
      next: jokes => {
        this.jokes = jokes;
        this.loading = false;
      },
      error: err => {
        this.error = 'Failed to load jokes';
        this.loading = false;
        console.error(err);
      }
    });
  }
}

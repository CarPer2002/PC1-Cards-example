/**
 * summary: Root AppComponent. Presents toolbar, router-outlet, and footer.
 * author: Jhordi Carranza
 */
import { Component } from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';
import {RouterOutlet} from '@angular/router';
import {FooterComponent} from './shared/footer/footer.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [
    MatToolbar,
    RouterOutlet,
    FooterComponent
  ],
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'ChuckNorris';
}

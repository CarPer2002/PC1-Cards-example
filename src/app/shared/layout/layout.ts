import { Component } from '@angular/core';
import {MatToolbar, MatToolbarModule, MatToolbarRow} from '@angular/material/toolbar';
import {TranslatePipe} from '@ngx-translate/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatButton, MatButtonModule} from '@angular/material/button';
import {LanguageSwitcher} from '../language-switcher/language-switcher';
import {FooterComponent} from '../footer/footer.component';
import {BrowserModule} from '@angular/platform-browser';

@Component({
  selector: 'app-layout',
  imports: [
    BrowserModule,
    MatToolbarModule,
    MatButtonModule,
    TranslatePipe,
    MatButtonModule,
    MatToolbarModule,
    MatButton,
    LanguageSwitcher,
    RouterOutlet,


  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {
  options = []
}

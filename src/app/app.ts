import {Component, inject, signal} from '@angular/core';

import {TranslateService} from '@ngx-translate/core';
import {Layout} from './shared/layout/layout';
import {MatToolbar} from '@angular/material/toolbar';
import {RouterOutlet} from '@angular/router';
import {FooterComponent} from './shared/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    Layout,
    MatToolbar,
    RouterOutlet,
    FooterComponent
  ],
  templateUrl:'./app.html',
  styleUrl:'./app.css'
})

export class App{
  protected readonly title = signal('PC1Practice4');
  private translate: TranslateService;

  constructor(){
    this.translate = inject(TranslateService);
    this.translate.addLangs(['en', 'es']);
    this.translate.use('en');
  }
}

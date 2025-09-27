/**
 * summary: Root AppModule for the application.
 * author: Jhordi Carranza
 */

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

// Components
import { AppComponent } from './app.component';
import { AllJokesComponent } from './chuck-norris-app/presentation/components/all-jokes/all-jokes.component';
import { FooterComponent } from './shared/footer/footer.component';

// Routes
import { APP_ROUTES } from './app.routes';

import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [  // 👈 Aquí deben estar tus componentes

  ],
  imports: [       // 👈 Aquí SOLO módulos
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterModule.forRoot(APP_ROUTES),
    MatToolbarModule,
    MatGridListModule,
    MatCardModule,
    MatButtonModule,
    AppComponent,
    AllJokesComponent,
    FooterComponent
  ],
  providers: [],
  bootstrap: [AppComponent] // 👈 Aquí ya funciona
})
export class AppModule {}

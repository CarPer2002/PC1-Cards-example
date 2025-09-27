/**
 * summary: Footer shared component.
 * author: Jhordi Carranza
 */
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  copyright =
    'Copyright © 2023 ChuckNorris.io, All rights reserved.';
  developer = 'Developed by - 20123456 Jhordi Carranza';
}

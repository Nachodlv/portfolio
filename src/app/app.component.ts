import {Component} from '@angular/core';
import {SectionsComponent} from './sections/sections.component';

@Component({
  selector: 'app-root',
  imports: [SectionsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}

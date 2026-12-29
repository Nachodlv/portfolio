import {Component, input} from '@angular/core';
import {Work} from './work';

@Component({
  selector: 'app-work-experience',
  templateUrl: './work-experience.component.html',
  styleUrl: './work-experience.component.scss',
})
export class WorkExperienceComponent {
  readonly work = input.required<Work>();
}

import {Component} from '@angular/core';
import {Work} from './work-experience/work';
import {WorkExperienceComponent} from './work-experience/work-experience.component';

@Component({
  selector: 'app-working-experience',
  imports: [WorkExperienceComponent],
  templateUrl: './working-experiences.component.html',
  styleUrl: './working-experiences.component.scss',
})
export class WorkingExperiencesComponent {
  protected readonly works = [
    new Work('Sirius Software', '../../../../assets/images/work-experience/sirius-logo.svg', new Date()),
  ];
}

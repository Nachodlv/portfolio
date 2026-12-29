import {DatePipe, NgClass} from '@angular/common';
import {Component, inject} from '@angular/core';
import {BsModalRef} from 'ngx-bootstrap/modal';
import {Project, ProjectDetailsPositioning} from '../../../models/project';
import {DurationPipe} from '../../../pipes/duration-pipe';
import {TechnologyComponent} from '../technology/technology.component';
import {MediaCarouselComponent} from './media-carousel/media-carousel.component';

@Component({
  selector: 'app-project-details',
  imports: [DatePipe, DurationPipe, MediaCarouselComponent, NgClass, TechnologyComponent],
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.scss', '../projects.component.scss'],
})
export class ProjectDetailsComponent {

  /** Set by the modal's initial state, which can't write to signal inputs */
  project!: Project;

  protected readonly ProjectDetailsPositioning = ProjectDetailsPositioning;

  private readonly bsModalRef = inject(BsModalRef);

  protected closeModal() {
    this.bsModalRef.hide();
  }
}

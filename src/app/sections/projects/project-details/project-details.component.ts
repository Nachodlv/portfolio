import {DatePipe, NgClass} from '@angular/common';
import {Component, inject, Input} from '@angular/core';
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

  /** Not signal inputs, because the modal's initial state can't write to them */
  @Input({required: true}) project!: Project;
  /** Where the close button leads when there is no modal to close */
  @Input() closeUrl?: string;

  protected readonly ProjectDetailsPositioning = ProjectDetailsPositioning;

  private readonly bsModalRef = inject(BsModalRef, {optional: true});

  protected closeModal() {
    this.bsModalRef?.hide();
  }
}

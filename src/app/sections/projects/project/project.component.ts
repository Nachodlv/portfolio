import {Location} from '@angular/common';
import {Component, DestroyRef, inject, input, OnDestroy, OnInit} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {ActivatedRoute} from '@angular/router';
import {BsModalRef, BsModalService} from 'ngx-bootstrap/modal';
import {take} from 'rxjs';
import {Project} from '../../../models/project';
import {ProjectMediaType} from '../../../models/project-media';
import {ProjectDetailsComponent} from '../project-details/project-details.component';
import {TechnologyComponent} from '../technology/technology.component';

@Component({
  selector: 'app-project',
  imports: [TechnologyComponent],
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss', '../projects.component.scss'],
})
export class ProjectComponent implements OnInit, OnDestroy {

  readonly project = input.required<Project>();

  protected readonly mediaType = ProjectMediaType;

  private readonly modalService = inject(BsModalService);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly destroyRef = inject(DestroyRef);

  private bsModalRef?: BsModalRef<ProjectDetailsComponent>;

  ngOnInit() {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(paramMap => {
        if (paramMap.get('id') === this.project().id) {
          this.openProjectDetails();
        } else {
          this.bsModalRef?.hide();
        }
      });
  }

  ngOnDestroy() {
    this.bsModalRef?.hide();
  }

  protected openProjectDetails() {
    const tabUrl = `/${this.route.snapshot.url[0].path}`;
    const projectUrl = `${tabUrl}/${this.project().id}`;
    this.location.replaceState(projectUrl);

    const modalRef = this.modalService.show(ProjectDetailsComponent, {
      initialState: {project: this.project()},
      class: 'modal-lg',
    });
    this.bsModalRef = modalRef;
    modalRef.onHidden?.pipe(take(1)).subscribe(() => {
      if (this.bsModalRef === modalRef) {
        this.bsModalRef = undefined;
      }
      // The address already points somewhere else when the pop-up was closed by a navigation
      if (this.location.path() === projectUrl) {
        this.location.replaceState(tabUrl);
      }
    });
  }
}

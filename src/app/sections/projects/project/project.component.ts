import {isPlatformBrowser, Location} from '@angular/common';
import {Component, computed, DestroyRef, inject, input, OnDestroy, OnInit, PLATFORM_ID} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {ActivatedRoute} from '@angular/router';
import {BsModalRef, BsModalService} from 'ngx-bootstrap/modal';
import {take} from 'rxjs';
import {Project} from '../../../models/project';
import {ProjectMediaType} from '../../../models/project-media';
import {getProjectUrl, ProjectTab} from '../../../models/project-tab';
import {PageMetadata} from '../../../page-metadata';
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

  protected readonly projectUrl = computed(() => getProjectUrl(this.project()));
  protected readonly mediaType = ProjectMediaType;

  private readonly modalService = inject(BsModalService);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly metadata = inject(PageMetadata);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  private bsModalRef?: BsModalRef<ProjectDetailsComponent>;

  ngOnInit() {
    if (!this.isBrowser) {
      return;
    }
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(paramMap => {
        // Closing the pop-up changes the address but not the route, so the route alone could open it again when a
        // search recreates this component
        const path = this.location.path().split('?')[0];
        if (paramMap.get('id') === this.project().id && path === this.projectUrl()) {
          // Not animated, because the prerendered page already shows the project
          this.openProjectDetails(false);
        } else {
          this.bsModalRef?.hide();
        }
      });
  }

  ngOnDestroy() {
    this.bsModalRef?.hide();
  }

  protected onLinkClick(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) {
      // Let the browser open the project in a new tab or window, without also opening the pop-up
      event.stopPropagation();
    } else {
      event.preventDefault();
    }
  }

  protected openProjectDetails(animated = true) {
    const tab: ProjectTab = this.route.snapshot.data['tab'];
    const projectUrl = this.projectUrl();
    this.location.replaceState(projectUrl);
    this.metadata.setProject(this.project());

    const modalRef = this.modalService.show(ProjectDetailsComponent, {
      initialState: {project: this.project()},
      class: 'modal-lg',
      animated,
    });
    this.bsModalRef = modalRef;
    modalRef.onHidden?.pipe(take(1)).subscribe(() => {
      if (this.bsModalRef === modalRef) {
        this.bsModalRef = undefined;
      }
      // The address already points somewhere else when the modal was closed by a navigation
      if (this.location.path() === projectUrl) {
        this.location.replaceState(tab.url);
        this.metadata.setTab(tab);
      }
    });
  }
}

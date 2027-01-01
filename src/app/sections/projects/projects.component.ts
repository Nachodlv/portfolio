import {isPlatformServer} from '@angular/common';
import {Component, computed, inject, PLATFORM_ID, signal} from '@angular/core';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {FormsModule} from '@angular/forms';
import {ActivatedRoute} from '@angular/router';
import {map} from 'rxjs';
import {findProject, getProjectsOfTab, ProjectTab} from '../../models/project-tab';
import {PageMetadata} from '../../page-metadata';
import {SearchProjectPipe} from '../../pipes/search-project.pipe';
import {ProjectDetailsComponent} from './project-details/project-details.component';
import {ProjectComponent} from './project/project.component';

@Component({
  selector: 'app-projects',
  imports: [FormsModule, ProjectComponent, ProjectDetailsComponent, SearchProjectPipe],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  host: {
    class: 'w-100',
  },
})
export class ProjectsComponent {

  private readonly route = inject(ActivatedRoute);

  protected readonly searchInput = signal('');
  protected readonly tab = toSignal(this.route.data.pipe(map(data => data['tab'] as ProjectTab)), {requireSync: true});
  protected readonly projects = computed(() => getProjectsOfTab(this.tab()));

  /** The pop-up needs scripts to open, so the prerendered page of a project contains a static copy of it */
  protected readonly prerenderedProject = isPlatformServer(inject(PLATFORM_ID))
    ? findProject(this.route.snapshot.params['id'])
    : undefined;

  constructor() {
    const metadata = inject(PageMetadata);
    this.route.data.pipe(takeUntilDestroyed()).subscribe(data => {
      const project = findProject(this.route.snapshot.params['id']);
      if (project) {
        metadata.setProject(project);
      } else {
        metadata.setTab(data['tab']);
      }
    });
  }
}

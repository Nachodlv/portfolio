import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ActivatedRoute} from '@angular/router';
import {Project} from '../../models/project';
import {ProjectGroup} from '../../models/project-group';
import {SearchProjectPipe} from '../../pipes/search-project.pipe';
import {ProjectComponent} from './project/project.component';

@Component({
  selector: 'app-projects',
  imports: [FormsModule, ProjectComponent, SearchProjectPipe],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  host: {
    class: 'w-100',
  },
})
export class ProjectsComponent {

  protected readonly searchInput = signal('');
  protected readonly projects: Project[];

  constructor() {
    const projectGroups: ProjectGroup[] = inject(ActivatedRoute).snapshot.data['projectGroups'];
    this.projects = projectGroups.flatMap(group => group.projects);
  }
}

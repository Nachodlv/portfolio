import {ActivatedRouteSnapshot, Route, Routes} from '@angular/router';
import {ProjectsComponent} from './sections/projects/projects.component';
import {findProject, getTabOfProject, projectsPath, projectTabs} from './models/project-tab';

export const routes: Routes = [
  // Not a redirect: a prerendered one drops the fragment, which old links need
  { path: '', pathMatch: 'full', component: ProjectsComponent, data: { tab: projectTabs[0] } },
  ...projectTabs.map((tab): Route => ({ path: tab.url.substring(1), component: ProjectsComponent, data: { tab } })),
  {
    path: `${projectsPath}/:id`,
    component: ProjectsComponent,
    canMatch: [(_route, segments) => findProject(segments[1].path) !== undefined],
    resolve: { tab: (route: ActivatedRouteSnapshot) => getTabOfProject(route.params['id']) },
  },
];

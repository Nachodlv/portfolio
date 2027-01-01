import {ActivatedRouteSnapshot, Route, Routes} from '@angular/router';
import {ProjectsComponent} from './sections/projects/projects.component';
import {findProject, getTabOfProject, projectsPath, projectTabs} from './models/project-tab';

export const routes: Routes = [
  // Not a redirect: a prerendered one is an empty page, without a preview for links to the site's root
  { path: '', pathMatch: 'full', component: ProjectsComponent, data: { tab: projectTabs[0] } },
  ...projectTabs.map((tab): Route => ({ path: tab.url.substring(1), component: ProjectsComponent, data: { tab } })),
  {
    path: `${projectsPath}/:id`,
    component: ProjectsComponent,
    canMatch: [(_route, segments) => findProject(segments[1].path) !== undefined],
    resolve: { tab: (route: ActivatedRouteSnapshot) => getTabOfProject(route.params['id']) },
  },
];

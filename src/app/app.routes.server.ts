import {PrerenderFallback, RenderMode, ServerRoute} from '@angular/ssr';
import {projectsPath, visibleProjects} from './models/project-tab';

export const serverRoutes: ServerRoute[] = [
  {
    path: `${projectsPath}/:id`,
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => visibleProjects.map(({id}) => ({id})),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];

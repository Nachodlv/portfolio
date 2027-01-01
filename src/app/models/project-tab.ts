import {Project} from './project';
import {allProjects, personalGroup, professionalGroup, ProjectGroup, talksGroup} from './project-group';

export interface ProjectTab {
  heading: string;
  url: string;
  projectGroups: ProjectGroup[];
}

const allProjectsTab: ProjectTab = { heading: 'All Projects', url: '/all-projects', projectGroups: allProjects };

/** The links in 404.html must match these */
export const projectTabs: ProjectTab[] = [
  { heading: 'Professional Projects', url: '/professional-projects', projectGroups: professionalGroup },
  { heading: 'Talks', url: '/talks', projectGroups: talksGroup },
  { heading: 'Personal Projects', url: '/personal-projects', projectGroups: personalGroup },
  allProjectsTab,
];

/** The first path segment of every project's address */
export const projectsPath = 'projects';

export const visibleProjects: Project[] = getProjectsOfTab(allProjectsTab);

export function getProjectsOfTab(tab: ProjectTab): Project[] {
  return tab.projectGroups.flatMap(group => group.projects);
}

export function getProjectUrl(project: Project): string {
  return `/${projectsPath}/${project.id}`;
}

export function findProject(id: string): Project | undefined {
  return visibleProjects.find(project => project.id === id);
}

/** The tab shown behind a project that is opened from its address */
export function getTabOfProject(id: string): ProjectTab {
  return projectTabs.find(tab => getProjectsOfTab(tab).some(project => project.id === id)) ?? projectTabs[0];
}

export function getTabOfPath(path: string): ProjectTab {
  const [firstSegment, id] = path.split(/[?#]/)[0].split('/').filter(segment => segment);
  if (firstSegment === projectsPath) {
    return getTabOfProject(id);
  }
  return projectTabs.find(tab => tab.url === `/${firstSegment}`) ?? projectTabs[0];
}

import {inject, Injectable} from '@angular/core';
import {Meta, Title} from '@angular/platform-browser';
import {Project} from './models/project';
import {ProjectMedia, ProjectMediaType} from './models/project-media';
import {getProjectUrl, ProjectTab} from './models/project-tab';

const author = 'Ignacio de la Vega';
const siteUrl = 'https://ignaciodelavega.com';
const defaultImage = 'assets/images/me.jpeg';

/** Keeps the page's title and its preview in search results and shared links up to date */
@Injectable({providedIn: 'root'})
export class PageMetadata {

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  setTab(tab: ProjectTab): void {
    this.set(tab.heading, `${tab.heading} by ${author}`, `/${tab.url}`, defaultImage);
  }

  setProject(project: Project): void {
    this.set(project.title, project.description[0], getProjectUrl(project), this.getImage(project));
  }

  private set(title: string, description: string, path: string, image: string): void {
    this.title.setTitle(`${title} | ${author}`);
    this.meta.updateTag({name: 'description', content: description});
    this.meta.updateTag({name: 'twitter:card', content: 'summary_large_image'});
    this.setOpenGraphTag('type', 'website');
    this.setOpenGraphTag('site_name', author);
    this.setOpenGraphTag('title', title);
    this.setOpenGraphTag('description', description);
    this.setOpenGraphTag('url', siteUrl + path);
    // Previews need the image's full address
    this.setOpenGraphTag('image', new URL(image, siteUrl).href);
  }

  private setOpenGraphTag(name: string, content: string): void {
    this.meta.updateTag({property: `og:${name}`, content});
  }

  private getImage(project: Project): string {
    const isImage = (media: ProjectMedia) => media.type === ProjectMediaType.IMAGE && !!media.source;
    return [project.image, ...project.media].find(isImage)?.source ?? defaultImage;
  }
}

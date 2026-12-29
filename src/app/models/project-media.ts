
export class ProjectMedia {
  public source?: string;
  public fullHeight = true;
  /** Shows the whole image instead of cropping it, with a link to open it at full size */
  public isDiagram = false;
  public type: ProjectMediaType = ProjectMediaType.IMAGE;
  public title?: string;
  public description?: string;

  public constructor(source: string | undefined,
                     type: ProjectMediaType = ProjectMediaType.IMAGE,
                     title?: string,
                     description?: string) {

    this.source = source;
    this.type = type;
    this.title = title;
    this.description = description;
  }

  public static newTextMedia(title: string, description?: string) : ProjectMedia {
    return new ProjectMedia(undefined, ProjectMediaType.TEXT, title, description);
  }

  public static newDiagramMedia(source: string, title: string): ProjectMedia {
    const media = new ProjectMedia(source, ProjectMediaType.IMAGE, title);
    media.isDiagram = true;
    return media;
  }

  public static getGoogleDriveUrl(imageId: string, width = 1000): string {
    return `https://lh3.googleusercontent.com/d/${imageId}=w${width}`;
  }
  public static getYoutubeUrl(videoId: string): string {
    return `https://www.youtube.com/embed/${videoId}`;
  }

  public setFullHeight(fullHeight: boolean) : ProjectMedia {
    const newProjectMedia : ProjectMedia = {... this};
    newProjectMedia.fullHeight = fullHeight;
    return newProjectMedia;
  }
}

export enum ProjectMediaType {
  VIDEO,
  IMAGE,
  TEXT
}

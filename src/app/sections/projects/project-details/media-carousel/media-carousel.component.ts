import {Component, Input, OnInit} from '@angular/core';
import {DomSanitizer, SafeUrl} from '@angular/platform-browser';
import {ProjectMedia, ProjectMediaType} from '../../../../models/project-media';


@Component({
  selector: 'app-media-carousel',
  templateUrl: './media-carousel.component.html',
  styleUrls: ['./media-carousel.component.scss']
})
export class MediaCarouselComponent implements OnInit {

  @Input() media: ProjectMedia[];
  public mediaType = ProjectMediaType;
  public urlsSanitized?: SafeUrl[] = [];
  public carouselHovered: boolean;

  constructor(public sanitizer: DomSanitizer) {
  }

  ngOnInit() {
    this.media.forEach((media) => {
      this.urlsSanitized.push(this.sanitizeUrl(media.source));
    });
  }

  private sanitizeUrl(url: string) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  public mouseEnterCarousel() {
    this.carouselHovered = true;
  }

  public mouseExitCarousel() {
    this.carouselHovered = false;
  }

}

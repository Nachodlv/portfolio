import {LowerCasePipe, NgClass} from '@angular/common';
import {Component, computed, inject, input, signal} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {CarouselModule} from 'ngx-bootstrap/carousel';
import {ProjectMedia, ProjectMediaType} from '../../../../models/project-media';

@Component({
  selector: 'app-media-carousel',
  imports: [CarouselModule, LowerCasePipe, NgClass],
  templateUrl: './media-carousel.component.html',
  styleUrl: './media-carousel.component.scss',
})
export class MediaCarouselComponent {

  readonly media = input.required<ProjectMedia[]>();

  protected readonly mediaType = ProjectMediaType;
  protected readonly carouselHovered = signal(false);

  private readonly sanitizer = inject(DomSanitizer);

  protected readonly urlsSanitized = computed(() =>
    this.media().map(media => this.sanitizer.bypassSecurityTrustResourceUrl(media.source ?? '')));
}

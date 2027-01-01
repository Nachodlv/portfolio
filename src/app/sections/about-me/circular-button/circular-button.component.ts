import {Component, computed, inject, input} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {PopoverModule} from 'ngx-bootstrap/popover';

@Component({
  selector: 'app-circular-button',
  imports: [PopoverModule],
  templateUrl: './circular-button.component.html',
  styleUrl: './circular-button.component.scss',
})
export class CircularButtonComponent {

  readonly svg = input.required<string>();
  readonly href = input<string>();
  readonly buttonPopover = input<string>();
  readonly text = input<string>();

  // SVG Position
  readonly width = input(0);
  readonly height = input(0);
  readonly x = input(0);
  readonly y = input(0);

  private readonly sanitizer = inject(DomSanitizer);

  // The whole element is set as HTML because prerendering can't set the contents of an existing SVG
  protected readonly svgElement = computed(() => this.sanitizer.bypassSecurityTrustHtml(
    `<svg viewBox="${this.x()} ${this.y()} ${this.width()} ${this.height()}">${this.svg()}</svg>`));
}

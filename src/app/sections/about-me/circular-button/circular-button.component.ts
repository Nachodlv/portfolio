import {AfterViewInit, Component, ElementRef, input, viewChild} from '@angular/core';
import {PopoverModule} from 'ngx-bootstrap/popover';

@Component({
  selector: 'app-circular-button',
  imports: [PopoverModule],
  templateUrl: './circular-button.component.html',
  styleUrl: './circular-button.component.scss',
})
export class CircularButtonComponent implements AfterViewInit {

  readonly svg = input.required<string>();
  readonly href = input<string>();
  readonly buttonPopover = input<string>();
  readonly text = input<string>();

  // Popover Dropdown
  readonly dropdownToggle = input<boolean>();
  readonly ariaControls = input<string>();
  readonly popOverId = input<string>();

  // SVG Position
  readonly width = input(0);
  readonly height = input(0);
  readonly x = input(0);
  readonly y = input(0);

  private readonly svgElement = viewChild.required<ElementRef<SVGSVGElement>>('svgElement');

  ngAfterViewInit() {
    this.svgElement().nativeElement.innerHTML = this.svg();
  }
}

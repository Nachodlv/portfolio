import {Component, input} from '@angular/core';
import {PopoverModule} from 'ngx-bootstrap/popover';
import {Technology} from '../../../models/technologies';

@Component({
  selector: 'app-technology',
  imports: [PopoverModule],
  templateUrl: './technology.component.html',
  styleUrl: './technology.component.scss',
})
export class TechnologyComponent {
  readonly technology = input.required<Technology>();
}

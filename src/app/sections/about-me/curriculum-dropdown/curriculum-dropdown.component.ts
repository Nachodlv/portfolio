import {Component} from '@angular/core';
import {BsDropdownModule} from 'ngx-bootstrap/dropdown';
import {userIcon} from '../../../svgs/svgs';
import {CircularButtonComponent} from '../circular-button/circular-button.component';
import {Curriculum} from './curriculum';

@Component({
  selector: 'app-curriculum-dropdown',
  imports: [BsDropdownModule, CircularButtonComponent],
  templateUrl: './curriculum-dropdown.component.html',
  styleUrl: './curriculum-dropdown.component.scss',
})
export class CurriculumDropdownComponent {
  protected readonly userIcon = userIcon;

  protected readonly curriculums = [
    new Curriculum('assets/documents/curriculum/CurriculumEN.pdf', 'English'),
    new Curriculum('assets/documents/curriculum/CurriculumES.pdf', 'Spanish'),
  ];
}

import {Component} from '@angular/core';
import {envelopeIcon, githubIcon, linkedInIcon, userIcon} from '../../svgs/svgs';
import {ProjectMedia} from '../../models/project-media';
import {CircularButtonComponent} from './circular-button/circular-button.component';

@Component({
  selector: 'app-about-me',
  imports: [CircularButtonComponent],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.scss',
})
export class AboutMeComponent {
  protected readonly githubIcon = githubIcon;
  protected readonly linkedInIcon = linkedInIcon;
  protected readonly envelopeIcon = envelopeIcon;
  protected readonly userIcon = userIcon;

  protected readonly profileImage = ProjectMedia.getGoogleDriveUrl('1TWZjFD9tM5P4w5zWc_rciI3wpoHdgf2z');
}

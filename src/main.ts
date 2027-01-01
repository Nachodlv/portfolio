import {bootstrapApplication} from '@angular/platform-browser';
import {AppComponent} from './app/app.component';
import {appConfig} from './app/app.config';
import {getPathOfOldLink} from './app/models/project-tab';

const pathOfOldLink = getPathOfOldLink(location.hash);
if (pathOfOldLink) {
  history.replaceState(null, '', pathOfOldLink);
}

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));

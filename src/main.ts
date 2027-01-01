import {bootstrapApplication} from '@angular/platform-browser';
import {AppComponent} from './app/app.component';
import {appConfig} from './app/app.config';
import {getPathOfOldLink} from './app/models/project-tab';

const pathOfOldLink = getPathOfOldLink(location.hash);
if (pathOfOldLink) {
  history.replaceState(null, '', pathOfOldLink);
}

// Opening an old link while already at the site's root only changes the fragment, without loading the page again
addEventListener('hashchange', () => {
  const path = getPathOfOldLink(location.hash);
  if (path) {
    location.replace(path);
  }
});

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));

import {bootstrapApplication, BootstrapContext} from '@angular/platform-browser';
import {setTheme} from 'ngx-bootstrap/utils';
import {AppComponent} from './app/app.component';
import {config} from './app/app.config.server';

// ngx-bootstrap otherwise detects the version by adding an element to the page, which fails without a browser
setTheme('bs4');

const bootstrap = (context: BootstrapContext) => bootstrapApplication(AppComponent, config, context);

export default bootstrap;

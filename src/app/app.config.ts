import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter, withEnabledBlockingInitialNavigation} from '@angular/router';
import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Blocking keeps the prerendered page on screen until its replacement is ready
    provideRouter(routes, withEnabledBlockingInitialNavigation()),
  ],
};

import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import {provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling} from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {provideHttpClient, withFetch, withInterceptors} from '@angular/common/http';
import {authInterceptor} from './core/auth/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes,
      // withEnabledBlockingInitialNavigation(),
      withInMemoryScrolling(({anchorScrolling: "enabled"}))
    ),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(), // Включаем HttpClient с поддержкой fetch
      withInterceptors([authInterceptor])
    )
  ]
};


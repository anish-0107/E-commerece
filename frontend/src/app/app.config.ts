import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

import { MessageService } from 'primeng/api';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { CookieInter } from './core/interceptor/cookie-inter';
import { ErrorInterceptor } from './core/interceptor/error-interceptor';

const MyPreset = definePreset(Aura, {
  components: {
    toast: {
      success: {
        background: '#7233b0',
        color: '#ffffff'
      }
    }
  }
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([CookieInter, ErrorInterceptor])
    ),
    MessageService,
    providePrimeNG({
      theme: {
        preset: MyPreset
      }
    })

  ]
};


import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection,importProvidersFrom ,inject } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
 import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
 import {provideTranslateService, TranslateService} from "@ngx-translate/core";
import {provideTranslateHttpLoader} from "@ngx-translate/http-loader";
 import { provideToastr } from 'ngx-toastr';
 import { ToastrService } from 'ngx-toastr';
import { provideClientHydration, withEventReplay, platformBrowser } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { headerInterceptor } from './core/interceptors/header/header.interceptor';
import { loadingInterceptor } from './core/interceptors/Loading/loading.interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes,withInMemoryScrolling({scrollPositionRestoration:'top'})), provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(),withInterceptors([headerInterceptor,loadingInterceptor])),
     provideAnimations(),  
     
     provideToastr( ) ,
      
      provideTranslateService({
      lang: 'en',
      fallbackLang: 'en',
      loader: provideTranslateHttpLoader({
        prefix: '/i18n/',
        suffix: '.json'
      })

    }),
    
    
  ]
};









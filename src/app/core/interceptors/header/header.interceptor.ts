import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { PlatformService } from '../../services/platformbrowser/platform.service';
 PlatformService

export const headerInterceptor: HttpInterceptorFn = (req, next) => 
  { 
    let platformService:PlatformService =inject(PlatformService)

    if(platformService.checkplatformBrowser())
    {
        
     if(localStorage.getItem('userToken'))
     {
       let UserToken:any={token:localStorage.getItem('userToken')}
      req=req.clone({
        setHeaders:UserToken
      })
     }
      
      }

    return next(req);
};

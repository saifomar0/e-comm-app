import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PlatformService } from '../../../core/services/platformbrowser/platform.service';
 

export const authGuard: CanActivateFn = (route, state) => {
  let router:Router =inject(Router)
  let platformService:PlatformService=inject(PlatformService)


if(platformService.checkplatformBrowser())
{

  if(localStorage.getItem('userToken'))
  {
    let x =localStorage.getItem('userToken')
    return true
  }
   
    return router.createUrlTree(['/login'])
  
  
  
}

 return router.createUrlTree(['/login'])
 

    
};

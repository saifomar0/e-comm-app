import { PlatformService } from './../../core/services/platformbrowser/platform.service';

import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { jwtDecode } from "jwt-decode";
import { Users } from '../../core/interfaces/users';
 

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
   constructor(private httpClient:HttpClient){
    if(this.platformService.checkplatformBrowser())
    {
      if(localStorage.getItem('userToken'))
      {
        this.setuserData()
      }
    }
    
    }
userData =new BehaviorSubject(null)
private platformService:PlatformService=inject(PlatformService)

 

registerapi(bodydata:object):Observable<any>
{
  return this.httpClient.post(`${environment.baseurl}auth/signup`,bodydata)
}

loginapi(bodydata:object):Observable<any>
{
  return this.httpClient.post(` ${environment.baseurl}auth/signin`,bodydata)
}

setuserData()
{
  if(localStorage.getItem("userToken"))
  {
     this.userData.next(jwtDecode(localStorage.getItem("userToken")!))
  }
  else
  {
    this.userData.next(null)
  }

 
}


forgetpass(uEmail:string):Observable<any>
{
  return this.httpClient.post(`${environment.baseurl}auth/forgotPasswords`,
    {
       "email":uEmail
    }
  )
}


resetCode(rCode:string):Observable<any>
{
  return this.httpClient.post(`${environment.baseurl}auth/verifyResetCode`,
    {
       "resetCode":rCode
    }
  )
}

updatePass(uEmail:string|null,nPass:string):Observable<any>
{
  return this.httpClient.put(`${environment.baseurl}auth/resetPassword`,
    {
      "email": uEmail,
      "newPassword":  nPass
    }
  )
}

}

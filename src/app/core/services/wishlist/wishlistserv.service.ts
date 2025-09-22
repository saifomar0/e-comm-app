import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class WishlistservService {

  private httpClient:HttpClient=inject(HttpClient)
  fav =new BehaviorSubject(true)




ngOnInit():void
{
    // this.getallwishlist()
}


  addtoWishlist(prodId:string):Observable<any>
  {
    return this.httpClient.post(`${environment.baseurl}wishlist`,{
         "productId": prodId

    },)
  }

  getallwishlist():Observable<any>
  {
    return this.httpClient.get(`${environment.baseurl}wishlist`)
  }
  
  removewishlist(prodId:string):Observable<any>
  {
    return this.httpClient.delete(`${environment.baseurl}wishlist/${prodId}`)
  }
  
}

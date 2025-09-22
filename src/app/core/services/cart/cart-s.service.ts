import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { PlatformService } from '../platformbrowser/platform.service';
  
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private httpClient:HttpClient=inject(HttpClient)
  // private usertokenHeader:any={token:localStorage.getItem('userToken')}
   private platform: PlatformService = inject(PlatformService);
  private numberofItems = new BehaviorSubject<number>(0);
  cartCount$ = this.numberofItems.asObservable();
    private usertokenHeader: any;

    
     constructor() {
    if (this.platform.checkplatformBrowser()) {
      const token = localStorage.getItem('userToken');
      this.usertokenHeader = { token };
    } else {
      this.usertokenHeader = { token: '' };  
    }
  }

  public setCartCount(count: number) {
    this.numberofItems.next(count);
  }
  

  addtocart(pId:string):Observable<any>
  {

    return this.httpClient.post(`${environment.baseurl}cart`,
      {
        "productId": pId
      }
      ,
       
)
  }


  updateCart(pId:string,productNumber:number):Observable<any>
  {
    return this.httpClient.put(`${environment.baseurl}cart/${pId}`,
      {
       "count": productNumber
      }
      ,
      
    )
  }

  getAllCart():Observable<any>
  {
    return this.httpClient.get(`${environment.baseurl}cart`,
       
    ).pipe(
    tap((res: any) => {
      if (res && res.data && res.data.products) {
        this.updateCartCount(res.data.products.length);
      } else {
        this.updateCartCount(0);
      }
    })
  );
    
  }
 

  removeItem(pId:string):Observable<any>
  {
    return this.httpClient.delete(`${environment.baseurl}cart/${pId}`, )
  }

  removeALL_ITEMS():Observable<any>
  {
    return this.httpClient.delete(`${environment.baseurl}cart`, )
  }

    updateCartCount(count: number) {
  this.numberofItems.next(count);
}
  
}

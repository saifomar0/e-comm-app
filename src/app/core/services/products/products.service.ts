import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
 

@Injectable({
  providedIn: 'root'
})
export class ProductsService 
{
  
  private httpClient:HttpClient=inject(HttpClient)


  getAllproducts():Observable<any>
  {
    return this.httpClient.get(`${environment.baseurl}products?limit=56`)
  }

  getSpecProducts(pId:string|null):Observable<any>
  {
    return this.httpClient.get(`${environment.baseurl}products/${pId}`)
  }

}

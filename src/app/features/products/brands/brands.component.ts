import { Component, inject, signal } from '@angular/core';
import { BrandsService } from '../../../core/services/brands/brands.service';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent
{

  ngOnInit():void
  {
    this.getAllbrands()
  }

  private brandsService:BrandsService=inject(BrandsService)

  brands=signal<any[]>([])

  getAllbrands()
  {
   return this.brandsService.getAllbrands().subscribe({
    next:(res)=>
    {
      
      this.brands.set(res.data)
    },
    error:(err)=>
    {
      console.log("bad",err)
    }
   })
  }

}

import { BrandsService } from './../../../../core/services/brands/brands.service';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-pop-brands',
  imports: [],
  templateUrl: './pop-brands.component.html',
  styleUrl: './pop-brands.component.scss'
})
export class PopBrandsComponent {
  private brandsService:BrandsService=inject(BrandsService)
   
  popbrands=signal<any[]>([ ])

  
  ngOnInit():void
  {
    this.getBrands()
  }

  getBrands()
  {
    this.brandsService.getAllbrands().subscribe({
      next:(res)=>
      {
         
        this.popbrands.set(res.data)
      },
      error:(err)=>
      {
         console.log("brands err",err)
      }
    })
  }

}
